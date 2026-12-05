# Changelog

## 0.3.0 — Animations, Games, Automod & waplus-as-API

> Publish line is 0.1.0 → 0.2.0 → 0.3.0. This release folds in the scraper runtime, multi-provider + premium toolkit, animations, games and API server. No breaking changes.

### Added — premium animations (`src/anim`)

- 10 premium animations + 2 bonus: loading bar, typing dots, rocket, dice, spinner, wave, matrix, countdown, heartbeat, fireworks, coin flip, slots.
- Pure frame generators (no socket needed) + `playAnimation` (send-once, edit-per-frame with resend fallback) + `playNamed` + 10 one-line `anim*` wrappers.
- `PlayOptions`: interval, mentions, quote, AbortSignal cancel, loops.

### Added — games, fun & automod (`src/games`)

- Games: `rollDice`, `flipCoin`, `playRps`/`rpsMessage`, trivia (`randomTrivia`, `formatTrivia`, `checkTriviaAnswer`), number guessing, per-chat `createLeaderboard`.
- Fun (offline): `randomQuote`, `randomJoke`, `randomFact`, `eightBall`.
- Automod: `checkMessage` (banned words / caps / flood), `addWarning`/`resetWarnings`, `automodNotice`.

### Added — waplus as an API (`src/server`)

- `createWaPlusServer(sock, { port, host, token })` — zero-dependency `node:http` REST API: `GET /health`, `POST /send|/image|/react|/group/kick|/group/invite|/status|/broadcast`.
- `buildRouteTable(sock)` — mount the same handlers in Express/Fastify/Hono yourself.
- Bearer-token auth, 2MB body cap, JSON in/out.

### Docs

- README rewritten as the complete usage manual: every module with copy-paste examples, full API-mode guide with cURL cookbook, all 10 animations documented.

### Validation

Run `npm test`, `npm run typecheck`, `npm run build` before release.

## 0.31.0 — Multi-Provider Baileys Support + Premium & Exclusive Features

Works with **@whiskeysockets/baileys**, **@musteqeem/baileys**, **plogme**, and **xadon** forks through one fork-agnostic socket layer (no static provider import; sockets are probed structurally).

### Added — provider compatibility (`src/providers`)

- `SUPPORTED_SOCKET_PACKAGES`, `detectSocketProvider`, `isCompatibleSocket`, `assertCompatibleSocket`.
- `resolveBaileysImport(preferred?)` — dynamically imports the first installed fork.
- `probeSocketCapabilities`, `callForkAlias`, `universalFollowNewsletter`, `universalUnfollowNewsletter`, `universalRequestPairingCode` — survive fork method renames.
- Baileys peers are now both optional; install any one (or more) of the supported forks.

### Added — premium toolkit (`src/premium`)

- Anti-delete watcher (`watchAntiDelete`, `buildAntiDeleteNotice`) + view-once inspector (`inspectViewOnce`).
- Anti-link/anti-spam (`extractSuspiciousLinks`, `isForbiddenLink`, `antiLinkWarning`).
- Welcome/goodbye automation (`watchGroupGreetings`, `renderGreeting`).
- Auto-read (`watchAutoRead`) + auto-react (`watchAutoReact`).
- Disappearing messages (`setDisappearingMessages`, `asEphemeral`).
- Scheduler (`createScheduler` with one-shot + daily reminders) and paced bulk sender (`bulkSend`).
- Mini chatbot (`createChatBot`) and poll tallying (`tallyPollUpdates`, `formatPollTally`).

### Added — exclusive (Baileys has none of these) (`src/extra`)

- Call guard (`watchCalls`, `parseCallEvent`) with auto-reject + reply.
- Profile super-layer (`fetchProfile`, `setProfileName`, `setBio`, `getAvatarUrl`).
- Chat ops (`archiveChat`, `muteChat`, `unmuteChat`, `pinChat`, `markChatUnread`, `setPresence`).
- Encrypted auth vault (`backupAuthEncrypted`, `restoreAuthEncrypted`, AES-256-GCM).
- HTTP webhooks (`attachWebhook`) for messages/connection/calls/groups.
- Health monitor (`createHealthMonitor`) with backoff guidance + uptime.
- AI bridge (`attachAIBridge`), translator command (`attachTranslator`), `prettyPairingCode`, `loginHint`.

### Validation

Run `npm test`, `npm run typecheck`, `npm run build` before release.

## 0.30.0 — Scraper Runtime & Publish-Safe Integrations

This release retains WaPlus WhatsApp developer utilities and adds an opt-in provider architecture for scraper integrations.

### Added

- `createScraperHub` — isolated provider registry with bounded concurrency, structured outcomes, cancellation, timeouts, optional explicit-key caching, and lifecycle events.
- `createWaPlusScraperHub` — preloaded public metadata providers for Open Graph, JSON, article text, page images and links, YouTube/TikTok oEmbed, GitHub user/repository, and npm package metadata.
- `suppliedScraperCatalog` — inventory of all scraper modules found in the supplied archive; catalog entries are discoverable but not executable.
- Typed provider descriptors, risk labels, lifecycle events, errors, run options, and result envelopes.
- Streaming response-size enforcement, URL preflight checks, manual redirect validation, cross-origin credential-header stripping, and AbortSignal support in built-in scraper HTTP requests.
- `docs/INTEGRATIONS.md`, `docs/SECURITY.md`, and `docs/SCRAPER-ENGINEERING.md`.

### Release boundary

The supplied scraper archive contains no license or dependency manifest. It includes adapters that call unofficial services, upload user media, emulate web-client/session behavior, and one module that invokes `child_process`. None of that source is imported into the WaPlus runtime or included in the npm package. It is represented by catalog metadata and can be integrated by application owners after license, security, and provider-terms review. No claim is made that the catalog-only integrations are production-ready or more capable than another project's scraper set.

### Changed

- Package version: `0.30.0`.
- The package `files` allowlist includes built output, core documentation, and release metadata only; it excludes archive inputs and workspace files.
- Prepublish validation runs tests, typecheck, and build.
- Scraper requests fail closed for common private/reserved URL targets and manually validate redirects.
- TikTok metadata no longer emits third-party watermark-removal candidate URLs; `noWatermarkCandidates` remains as a deprecated, always-empty compatibility field.

### Validation

Run `npm test`, `npm run typecheck`, `npm run build`, and `npm pack --dry-run` before release. The source workspace is not a published npm artifact until these checks pass in a clean environment.

---

## 0.2.0 — The Framework Release

> Historical release notes retained from the supplied project archive.

### New modules

- **sticker** — `sendSticker`, `sendStickerFromUrl`, `replySticker`, `validateStickerBuffer`, `stickerAttribution`
- **newsletter** — follow/unfollow/meta/send/mute helpers
- **status** — text/image/video status helpers
- **contact** — vCard builder, send contacts, display names, WhatsApp lookup
- **location** — static and live location helpers
- **auth** — pairing code helpers
- **cache** — `LruCache` with TTL and LRU behavior
- **privacy** — block/unblock/list helpers
- **logger** — leveled logger with child scopes

### Expanded modules

- Scrapers: article, meta tags, images, links, short URL, social metadata, GitHub, npm, and WhatsApp preview formatting.
- Messages: quoted text, mentions, rich sends, broadcast, forwarding, receipts, pin/star/edit/delete helpers.
- Groups: moderation, invite, join-request, and group information helpers.
- Text and utilities: tables, menus, escaping, excerpts, date and duration utilities.
- Store and media: search, recent/by-chat access, media buffer and size helpers.

---

## 0.1.0 — Initial release

- JID/phone utilities, message helpers, media, command router, guards, groups, message store, pipeline, polls, sessions, text, API client, downloaders, basic scrapers, events, queue, connection helpers, and general utilities.
