# Security Policy

## Supported versions

Security fixes are applied to the latest release on the `main` branch. If you are using an older version, upgrade to the latest compatible `waplus` release before reporting a problem. Include the exact waplus version, Node.js version, Baileys-compatible provider and version, and operating system in every report.

## Reporting a vulnerability

Please do **not** open a public issue for a suspected vulnerability. Do not include Baileys authentication state, session files, API keys, cookies, private messages, personal media, or other sensitive material in a report.

Use GitHub's private Security Advisory workflow for this repository when it is available. If that private channel is unavailable, contact the project maintainers through the repository's private GitHub contact options and request a confidential security review. If you need to demonstrate a problem, provide the smallest safe reproduction possible rather than live credentials or private data.

A useful report includes:

- a short description of the vulnerability and affected component;
- affected versions and the first version where you observed it;
- a minimal reproduction or proof of concept that does not access private data;
- expected and actual behavior;
- impact, including whether exploitation requires authentication, a live socket, a particular provider, or a specific deployment configuration;
- any suggested mitigation and a safe disclosure timeline.

Please allow the maintainers reasonable time to investigate and release a fix before making vulnerability details public. We will acknowledge valid reports, keep the reporter informed when practical, and credit reporters only with their permission.

## Security expectations for users

waplus does not grant access to WhatsApp or any third-party service. Application developers remain responsible for authorization, privacy, local law, provider terms, and the security of their deployment.

Keep Baileys authentication state private and out of source control. Restrict filesystem permissions, protect backups, rotate compromised credentials, and redact API keys, cookies, signed URLs, phone numbers, and message bodies from logs. Do not use pacing, presence, or automation helpers to evade enforcement or send unwanted messages.

The scraper and downloader features process untrusted URLs and third-party content. Use timeouts, byte limits, redirect limits, rate limits, concurrency limits, outbound network controls, and an application-specific allowlist where appropriate. Do not expose arbitrary scraping as an unauthenticated proxy, and do not process private content without appropriate consent.

For the implementation-level protections and release checklist, see [`docs/SECURITY.md`](./docs/SECURITY.md).

## Disclosure policy

The project follows coordinated disclosure where practical. A fix may be released before detailed public information is published. Security advisories should identify the affected versions, impact, mitigation, and fixed version once disclosure is appropriate.
