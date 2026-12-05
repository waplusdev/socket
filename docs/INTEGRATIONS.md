# Optional scraper integrations

WaPlus 0.30 exposes a provider contract and catalog without importing the supplied scraper archive into its runtime. `suppliedScraperCatalog` lists the adapters found in the user-provided `scraper.zip`; `available: false` is intentional. No catalog-only adapter is executed by `createWaPlusScraperHub`, and those JavaScript files are excluded from the published npm tarball.

## Why the separation exists

The supplied archive did not contain a license file or a dependency manifest. It also included code that calls third-party download/conversion services, uploads media, handles cookies, emulates anti-bot challenge behavior, and (in one module) invokes `child_process`. We cannot verify redistribution rights, current service terms, safety, or reliability from that archive alone. An npm release should not imply that these modules have been approved, supported, or granted a license.

To ship an adapter in your own application, first establish permission to use and redistribute its source, inspect its dependencies and network destinations, review the provider's current terms and privacy policy, and test its behavior. Obtain media-owner authorization where required. Do not use an adapter to access private accounts, bypass authentication, defeat access controls, or evade anti-abuse systems. The WaPlus maintainers make no uptime or compatibility promise for unofficial services.

## Catalog and inventory

```ts
import { suppliedScraperCatalog } from 'waplus'

for (const provider of suppliedScraperCatalog) {
  console.log(provider.id, provider.category, provider.risk, provider.available)
}
```

The catalog is metadata, not an executable module loader. It is useful for planning adapter coverage, presenting integrations in a UI, and tracking review status. `sourceFile` points to the name in the supplied archive, not a file shipped in the npm package.

## Implement an adapter

```ts
import { createWaPlusScraperHub } from 'waplus'

const hub = createWaPlusScraperHub({
  concurrency: 3,
  timeoutMs: 12_000,
  cacheTtlMs: 30_000,
  onEvent(event) {
    // Record event.type, providerId, elapsedMs, and errorCode only.
    // Never log input bodies, credentials, phone numbers, or media URLs with tokens.
  },
})

hub.register({
  descriptor: {
    id: 'my-public-metadata',
    category: 'search',
    description: 'Public metadata for a service I am authorized to query',
    risk: 'low',
    available: true,
    requires: [],
    notes: 'Uses the provider documented API.',
  },
  async run(input, { signal, requestId }) {
    const { url } = input as { url: string }
    // Validate the URL for the adapter's specific allowlist before making a request.
    // Honor signal; apply a response byte cap and avoid logging user content.
    return { requestId, url }
  },
})

const result = await hub.run('my-public-metadata', { url: 'https://example.org/' })
if (result.ok) console.log(result.value)
else console.error(result.error.code)
```

## Registration rules

Provider IDs are 1–64 characters and may contain letters, numbers, dots, underscores, and hyphens. IDs must be unique within a hub instance. `register` returns an unregister function. Every plugin supplies a descriptor and a `run` function. Mark a provider unavailable when it is informational only; the hub will return an `UNAVAILABLE` outcome rather than calling it.

## Runtime limits

The hub defaults to four concurrent calls and a 15-second timeout. `concurrency` and `timeoutMs` can be changed per hub. A timeout rejects the caller even if a provider ignores `AbortSignal`; adapters should still honor the signal so they can stop network activity and release resources promptly. `runMany` preserves input order and returns one discriminated outcome per call; individual provider failures do not reject the entire batch.

The optional cache is disabled by default. To cache, set `cacheTtlMs` and pass an explicit `cacheKey` for a deterministic, non-sensitive input. Never use predictable cache keys for credentials or personally identifying data. Clear memory with `hub.clearCache()`.

## Error handling

Outcomes are discriminated unions. `UNKNOWN_PROVIDER`, `UNAVAILABLE`, `TIMEOUT`, `ABORTED`, `PROVIDER_ERROR`, and `DUPLICATE_PROVIDER` describe lifecycle failures. Provider exceptions are kept as `cause` on the error, but should not be sent verbatim to end users because upstream errors can include URLs, query tokens, or payload fragments.

## Bringing one of the archived modules into an application

The archived JavaScript is retained in the project workspace for human review only and is not part of the package tarball. Its modules use different export styles and dependencies, so do not import the directory wholesale. Resolve dependencies explicitly; inspect every top-level statement; confirm that importing the module performs no network or process activity; and wrap one function at a time. Use an application-owned allowlist and bounded HTTP client. Avoid `eval`, shell interpolation, browser challenge emulation, session-cookie replay, credentials from users, and unbounded file downloads.

## Integration review checklist

- Confirm a valid license and preserve the original attribution.
- Identify every hostname, redirect, upload destination, API key, cookie, and telemetry call.
- Confirm the provider has authorized the interface being used.
- Remove challenge-solving, authentication bypass, and private-data access paths.
- Bound request time, response bytes, file bytes, redirects, retries, and concurrency.
- Reject local/private IP ranges and re-check every redirect target.
- Validate downloaded content type and file signature; generate safe filenames.
- Propagate abort signals and clean temporary files.
- Redact query tokens, cookies, signed URLs, message text, and media from logs.
- Add deterministic tests with mocked transport; keep live provider tests opt-in.
- Document provider availability as best effort and expose a clean failure path.
