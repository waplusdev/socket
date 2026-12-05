# Scrapers in WaPlus 0.30

WaPlus includes dependency-light helpers for public metadata and a typed runtime for application-owned provider adapters. It does not bundle the source code from the supplied scraper archive. For the full adapter review process see [`INTEGRATIONS.md`](./INTEGRATIONS.md); for security considerations see [`SECURITY.md`](./SECURITY.md).

## Quick example

```ts
import { scrapeOpenGraph, previewCard } from 'waplus'

const preview = await scrapeOpenGraph('https://example.org/article', {
  timeoutMs: 8_000,
  maxBytes: 512_000,
})
console.log(previewCard(preview))
```

## Built-in functions

| Function | Purpose |
|---|---|
| `scrapeOpenGraph(url, options?)` | Open Graph and basic metadata |
| `scrapeJson<T>(url, options?)` | JSON endpoint with response content-type check |
| `scrapeMetaTags(url, options?)` | First-seen meta name/property values |
| `scrapeArticle(url, options?)` | Lightweight `<article>`, `<main>`, or paragraph extraction |
| `scrapeImages(url, options?)` | Up to 50 discovered image URLs |
| `scrapeLinks(url, options?)` | Up to 200 absolute outbound links |
| `resolveShortUrl(url, options?)` | Bounded HEAD redirect resolution |
| `detectPlatform(url)` | Detect common social/video URL hosts |
| `scrapeYouTube(url, options?)` | YouTube oEmbed, then metadata fallback |
| `scrapeTikTok(url, options?)` | TikTok oEmbed, then metadata fallback |
| `scrapeSocialPost(url, options?)` | Public-link metadata and post ID hints |
| `scrapeGitHubUser(username, options?)` | Public GitHub user API |
| `scrapeGitHubRepo(owner, repo, options?)` | Public GitHub repository API |
| `scrapeNpm(packageName, options?)` | npm registry metadata |
| `previewCard(preview)` | Format a metadata record for a WhatsApp message |
| `scrapePreviewCard(url, options?)` | Non-throwing scrape-to-card convenience helper |
| `validateScrapeUrl(url)` | Validate a destination before a scraper request |

## Request options

```ts
interface ScrapeOptions {
  timeoutMs?: number       // default 12000
  maxBytes?: number        // default 2 MiB, enforced as the stream is read
  headers?: Record<string, string>
  signal?: AbortSignal
  maxRedirects?: number    // default 5, maximum 10
}
```

The built-in transport permits HTTP(S), rejects embedded user/password data in URLs, blocks common private/reserved destinations, resolves hostnames before use, manually validates redirects, strips supplied authorization/cookie headers across origins, and cancels responses after the byte cap. DNS preflight is not a substitute for an egress firewall: DNS can change between validation and connection. Avoid exposing these functions as an open proxy.

## Provider hub

```ts
import { createWaPlusScraperHub } from 'waplus'

const hub = createWaPlusScraperHub({
  concurrency: 4,
  timeoutMs: 12_000,
  cacheTtlMs: 30_000,
  onEvent: (event) => metrics.count(`scraper.${event.providerId}.${event.type}`),
})
const outcome = await hub.run('open-graph', { url: 'https://example.org/' })
if (outcome.ok) console.log(outcome.value)
else console.error(outcome.error.code)
```

`createWaPlusScraperHub` registers the WaPlus built-ins and adds every name from the supplied archive as unavailable catalog metadata. Those placeholders return an `UNAVAILABLE` outcome rather than executing source code. Use `createScraperHub()` to start with an empty registry. Register only reviewed adapters that you own or are licensed to use.

## Batch behavior

```ts
const results = await hub.runMany([
  { providerId: 'open-graph', input: { url: 'https://example.org/' } },
  { providerId: 'github-repo', input: { owner: 'WhiskeySockets', repo: 'Baileys' } },
])
```

A batch returns outcomes in the same order as calls were supplied. Concurrency is bounded by the hub setting. A provider failure is represented in its own result, so the rest of the batch can complete.

## Result handling

```ts
type ScraperOutcome<T> =
  | { ok: true; providerId: string; requestId: string; value: T; elapsedMs: number; cached: boolean }
  | { ok: false; providerId: string; requestId: string; error: ScraperHubError; elapsedMs: number }
```

Possible error codes include `UNKNOWN_PROVIDER`, `UNAVAILABLE`, `TIMEOUT`, `ABORTED`, `PROVIDER_ERROR`, and `DUPLICATE_PROVIDER`. Avoid returning raw upstream errors to end users; exception messages can contain URLs, tokens, or fragments of responses.

## Optional cache

The cache is off by default. It activates only when `cacheTtlMs` is positive and a call provides `cacheKey`. Make cache keys deterministic and account for every input that affects output. Never cache authentication responses, private content, or sensitive user input unless your application has an explicit data policy.

## Formatting previews

```ts
import { scrapeOpenGraph, previewCard } from 'waplus'

const value = await scrapeOpenGraph(url)
await reply(sock, message, previewCard(value))
```

The scraped title, text, image URL, and target link are untrusted. Escape or sanitize before rendering in HTML, and do not automatically fetch second-order URLs without your own policy checks.

## Public API and service expectations

Official or documented APIs are preferred where available. For third-party services, verify that the service permits your usage, obey rate limits, respect creators' rights, and provide a fallback when it is unavailable. No scraper can promise that a provider's markup, anti-abuse controls, or endpoint will remain stable. WaPlus does not promise to bypass platform restrictions, watermarks, authentication, paywalls, or anti-bot controls.
