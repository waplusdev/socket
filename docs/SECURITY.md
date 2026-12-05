# Security and responsible use

WaPlus is a developer toolkit. It does not grant access to WhatsApp, a website, or any third-party service. The application developer is responsible for authorization, privacy, and local law.

## Scraper URL protections

The built-in scraper HTTP path accepts only HTTP and HTTPS, rejects embedded URL credentials, blocks common local hostnames and private/reserved IP literals, resolves hostnames before requests, checks all resolved addresses, manually validates redirects, applies a redirect cap, honors cancellation, and enforces a streaming byte cap. It removes caller-supplied authorization and cookie headers when a redirect leaves the initial origin.

These are defense-in-depth checks, not a hardened proxy. DNS can change between the preflight lookup and connection (DNS rebinding), and transport-level behavior may vary between Node.js versions. Do not expose arbitrary URL scraping as an unauthenticated network proxy. In high-risk deployments, use an egress firewall or controlled proxy that blocks private and metadata-service ranges at connection time, restrict outbound domains, and limit request volume.

`resolveShortUrl` revalidates every redirect, but consumers should still validate the final URL before using it in a different privileged context. Do not fetch or embed returned image/link URLs without applying your own policy.

## Privacy and media

Scraper outputs can contain personal data, copyrighted media, tracking URLs, or embedded tokens. Store only what your application needs, apply retention limits, and avoid logging raw responses. Third-party image, audio, and video services may upload or retain input data; inspect their current policies before sending sensitive content. Do not process private messages or media without appropriate consent.

The supplied integration catalog contains several adapters that upload user files to external providers. Those integrations are catalog-only in the published WaPlus package. They are not endorsed services and are not enabled automatically.

## WhatsApp session and automation

Keep Baileys authentication state private and out of source control. Restrict filesystem permissions, protect backups, rotate compromised credentials, and do not share session files. Follow WhatsApp and Baileys terms and applicable messaging laws. The included typing, presence, delay, and rate-limiter helpers are ergonomics and pacing utilities; they do not make automation undetectable, compliant, or ban-proof. Do not use them to evade enforcement or send unwanted messages.

## Safe adapter practices

- Use official APIs and public data whenever possible.
- Obtain explicit authorization for content and accounts.
- Never scrape private communities, private profiles, or authenticated content through another person's session.
- Do not bypass login, paywalls, access controls, CAPTCHAs, anti-bot challenges, or watermarks.
- Validate provider IDs and input schemas before invoking an adapter.
- Set timeouts, byte limits, redirect limits, rate limits, and concurrency limits.
- Treat URLs, filenames, HTML, JSON, and error strings as untrusted input.
- Redact API keys, cookies, signed query strings, phone numbers, and message bodies from logs.
- Disable or remove any adapter whose license, source, or terms cannot be verified.

## Reporting a vulnerability

Do not post session files, API keys, or exploit details in a public issue. Contact the project maintainer through the repository's current security contact channel and include a minimal reproduction, affected version, expected impact, and a safe disclosure timeline. If no private channel is available, use a private repository security advisory. Rotate any credentials exposed during reproduction.

## Release checklist

1. Run tests and TypeScript checking.
2. Build ESM, CommonJS, and declaration outputs.
3. Inspect `npm pack --dry-run` to ensure it contains only intended files.
4. Confirm no `.env`, auth state, sample credentials, uploaded archives, temporary files, or unreviewed vendor code are packaged.
5. Review licenses and notices for all shipped code and dependencies.
6. Test installation from the packed tarball in a clean Node.js 18+ project.
7. Verify that any live network tests are opt-in and do not access private data.
