# Scraper runtime engineering handbook

## Architecture

```mermaid
flowchart LR
  App[Application] --> Hub[WaPlus Scraper Hub]
  Hub --> Registry[Typed provider registry]
  Hub --> Limits[Concurrency + timeout + cancellation]
  Hub --> Cache[Opt-in bounded cache]
  Registry --> Builtins[WaPlus public metadata helpers]
  Registry --> Plugins[Application-owned adapters]
  Catalog[Supplied source inventory] -. metadata only .-> Registry
  Builtins --> Net[Bounded HTTP scraper transport]
  Plugins --> Policy[Adapter-specific allowlist and authorization]
```

A hub instance is a dependency-injection boundary. It owns its plugin registry, semaphore, optional result cache, timeout configuration, and telemetry sink. It does not discover files, import arbitrary code, or execute an integration because its name appears in the catalog.

## Quick start

```ts
import { createWaPlusScraperHub } from 'waplus'

const hub = createWaPlusScraperHub({ concurrency: 4, timeoutMs: 10_000 })
const outcome = await hub.run('open-graph', { url: 'https://example.org/article' })
if (outcome.ok) {
  console.log(outcome.value)
} else {
  console.warn(outcome.error.code)
}
```

## Built-in provider inputs

| ID | Input | Result |
|---|---|---|
| `open-graph` | URL string or `{ url, options }` | `LinkPreview` |
| `json` | URL string or `{ url, options }` | Parsed JSON value |
| `article` | URL string or `{ url, options }` | `Article` |
| `images` | URL string or `{ url, options }` | Array of absolute image URLs |
| `links` | URL string or `{ url, options }` | Array of outbound HTTP(S) links |
| `youtube-oembed` | URL string or `{ url, options }` | `YouTubeMeta` |
| `tiktok-oembed` | URL string or `{ url, options }` | `TikTokMeta` |
| `github-user` | `{ username, options? }` | `GitHubUser` |
| `github-repo` | `{ owner, repo, options? }` | `GitHubRepo` |
| `npm-package` | `{ name, options? }` | `NpmMeta` |

The direct functions remain available and are often simpler for a one-off call. Use the hub when a project needs multiple providers under one lifecycle, a batch API, opt-in caching, or typed result envelopes.

## TypeScript adapter

```ts
import {
  createScraperHub,
  type ScraperPlugin,
  type ScraperContext,
} from 'waplus'

type LookupInput = { slug: string }
type LookupOutput = { title: string; canonicalUrl: string }

const plugin: ScraperPlugin<LookupInput, LookupOutput> = {
  descriptor: {
    id: 'docs-catalog',
    category: 'search',
    description: 'Fetches one public documentation landing page',
    risk: 'low',
    available: true,
  },
  async run(input, context: ScraperContext) {
    if (!/^[a-z0-9-]{1,80}$/i.test(input.slug)) throw new TypeError('Invalid slug')
    if (context.signal.aborted) throw new Error('Cancelled')
    return { title: input.slug, canonicalUrl: `https://docs.example.org/${input.slug}` }
  },
}

const hub = createScraperHub()
hub.register(plugin)
const response = await hub.run<LookupOutput>('docs-catalog', { slug: 'getting-started' })
```

## JavaScript adapter

```js
import { createWaPlusScraperHub } from 'waplus'

const hub = createWaPlusScraperHub({ concurrency: 2 })
hub.register({
  descriptor: {
    id: 'local-search',
    category: 'search',
    description: 'Application-provided lookup',
    risk: 'low',
    available: true,
  },
  async run(input, { signal }) {
    if (signal.aborted) throw new Error('Cancelled')
    return { query: String(input.query ?? '') }
  },
})
```

## Batch calls

```ts
const outcomes = await hub.runMany([
  { providerId: 'open-graph', input: { url: 'https://example.org/' } },
  { providerId: 'github-repo', input: { owner: 'WhiskeySockets', repo: 'Baileys' } },
])

for (const outcome of outcomes) {
  if (outcome.ok) console.log(outcome.providerId, outcome.elapsedMs)
  else console.error(outcome.providerId, outcome.error.code)
}
```

`runMany` starts one logical outcome for every input, respects the hub semaphore, and preserves input order. If the batch's `signal` aborts, each pending or in-flight call receives it. One plugin failure does not reject neighboring results.

## Cancellation and timeouts

```ts
const controller = new AbortController()
const work = hub.run('open-graph', { url }, { signal: controller.signal })
setTimeout(() => controller.abort('user-cancelled'), 250)
const result = await work
```

The hub returns `ABORTED` for caller cancellation and `TIMEOUT` when the configured timer expires. A plugin should pass the `signal` to every network operation and stop reading response bodies after cancellation. The hub races plugin completion against the abort signal; a non-cooperative plugin may still consume resources in the background, so adapters must implement cooperative cancellation.

## Cache design

```ts
const hub = createScraperHub({ cacheTtlMs: 60_000, cacheMaxEntries: 250 })
const result = await hub.run('open-graph', { url }, { cacheKey: `og:${url}` })
```

Caching is disabled unless `cacheTtlMs` is positive and `cacheKey` is explicitly set. Use a stable key that includes every semantic input: provider ID, normalized URL, locale, options that affect output, and the relevant content version. Never include secrets directly in a key. If you need a key based on sensitive data, use a keyed digest in your application and manage that key securely. The in-memory cache is process-local and is not a persistence layer.

## Event hooks

```ts
const hub = createWaPlusScraperHub({
  onEvent(event) {
    metrics.increment(`scraper.${event.providerId}.${event.type}`)
    if (event.elapsedMs !== undefined) metrics.observe('scraper.duration', event.elapsedMs)
  },
})
```

Events report only `start`, `success`, `error`, or `cancelled`, plus provider ID, request ID, elapsed milliseconds, and an optional error code. Sink exceptions are swallowed so monitoring cannot break application behavior. Do not enrich logs with raw inputs, whole URLs, cookies, response bodies, phone numbers, or media.

## HTTP scraper options

`ScrapeOptions` accepts:

| Option | Default | Meaning |
|---|---:|---|
| `timeoutMs` | 12,000 ms | Request deadline |
| `maxBytes` | 2 MiB | Maximum response bytes, enforced while streaming |
| `headers` | WaPlus User-Agent and Accept | Additional request headers |
| `signal` | None | Caller cancellation |
| `maxRedirects` | 5 | Manual redirect cap, clamped to 0–10 |

`validateScrapeUrl` checks protocol, embedded credentials, common local hostnames, IP literals, and resolved addresses. It may reject private/reserved destinations and DNS resolution failures. For a production public scraper, outbound egress controls remain necessary because DNS may change after preflight.

## WhatsApp link card

```ts
import { scrapeOpenGraph, previewCard, reply } from 'waplus'

const preview = await scrapeOpenGraph(url, { timeoutMs: 8_000, maxBytes: 512_000 })
await reply(sock, message, previewCard(preview))
```

Callers who want a non-throwing preview can use `scrapePreviewCard(url, options)`. Always decide whether to send the returned message to the current chat; scraped content is untrusted and can contain misleading titles, images, and links.

## Adapters and validation

Validate input shape before plugin execution. Restrict provider hostnames to a declared allowlist. Treat user URLs as untrusted. Revalidate all redirects. Enforce response byte limits before parsing. Parse HTML with a well-understood parser if needed, but avoid executing page scripts. Do not invoke shell commands with URL or filename data. Do not use provider cookies or credentials unless the adapter is explicitly authorized and the storage model is reviewed.

## Test patterns

```ts
import { describe, expect, it } from 'vitest'
import { createScraperHub } from 'waplus'

describe('my provider', () => {
  it('returns a structured outcome', async () => {
    const hub = createScraperHub()
    hub.register({
      descriptor: { id: 'fixture', category: 'other', description: 'fixture', risk: 'low', available: true },
      run: (input) => ({ value: input }),
    })
    const result = await hub.run('fixture', { value: 42 })
    expect(result.ok).toBe(true)
  })
})
```

Prefer mocked transports and fixture HTML/JSON over live websites. A live test should be opt-in, rate-limited, and limited to publicly accessible endpoints. Test failure, malformed payload, redirect, timeout, cancellation, byte overflow, and malicious URL inputs.

## Operational readiness

Measure latency and error rates by provider. Set per-provider rate limits in your application if upstream rules require them. Use bounded queues when jobs arrive faster than they complete. Provide retry only for transient failures and use exponential backoff with jitter; never retry authentication failures or access-control denials. Cache public metadata according to source terms. Expose adapters to operators individually so an unreliable provider can be disabled without a deployment.
