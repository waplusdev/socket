# Contributing to waplus

Thank you for helping improve waplus. It is a TypeScript toolkit for Baileys-compatible WhatsApp bots and a security-conscious scraper runtime for Node.js.

## Before you start

Please read the [README](./README.md), the relevant guide in [`docs/`](./docs/), and the [security policy](./SECURITY.md) before changing behavior that handles messages, media, authentication state, URLs, or third-party providers.

For substantial changes, open an issue first so the scope and design can be discussed before implementation. Small bug fixes, documentation improvements, tests, and focused maintenance changes can usually go directly through a pull request.

## Development requirements

- Node.js 18 or newer
- npm (the repository includes `package-lock.json`)
- A supported Baileys-compatible peer package when working on socket integrations

Install dependencies with:

```bash
npm ci
```

## Making changes

1. Create a focused branch from `main`.
2. Keep the change small enough to review and explain the user-visible behavior in the pull request.
3. Preserve the public ESM/CommonJS and TypeScript declaration outputs unless the change intentionally updates the package API.
4. Add or update tests for changed behavior. Prefer deterministic unit tests that do not require a live WhatsApp session, private account, QR code, or external service.
5. Update the README, guides, or changelog when the public API, security posture, supported providers, or user workflow changes.
6. Never commit credentials, Baileys auth state, private messages, personal media, `.env` files, API keys, or generated archives.

When changing scraper or downloader behavior, keep URL validation, redirect checks, byte limits, timeouts, cancellation, and credential-header handling intact unless the pull request explains the security trade-off. See [`docs/SECURITY.md`](./docs/SECURITY.md) for the implementation details.

## Required checks

Run all of these before opening a pull request:

```bash
npm test
npm run typecheck
npm run build
```

If the change affects publishing or package contents, also run:

```bash
npm pack --dry-run
```

Include any relevant limitations in the pull request description, especially if a test is opt-in, needs a peer package, or cannot run without a live service.

## Pull requests

Use the pull request template. Describe:

- what changed and why;
- the public API or behavior affected;
- tests and checks you ran;
- documentation or changelog updates;
- security, privacy, compatibility, or migration considerations.

Keep unrelated refactors out of the same pull request. Reviewers may request changes to improve API consistency, type safety, test coverage, documentation, or safe handling of external input.

## Issues and support

Use the issue templates for reproducible bugs and focused feature requests. Please search existing issues first and include the waplus version, Node.js version, Baileys-compatible provider and version, operating system, and a minimal reproduction when relevant.

Do not disclose credentials, authentication state, private messages, personal media, or unpatched vulnerability details in a public issue. Follow the [security policy](./SECURITY.md) for sensitive reports.

## Code of conduct

Participation in this project is governed by the [Code of Conduct](./CODE_OF_CONDUCT.md).
