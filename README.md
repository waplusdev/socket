<p align="center">
  <img src="./image/waplus-social-preview-1280x640.png" alt="Project banner" width="100%" />
</p>
<p align="center">
  <img
    src="https://capsule-render.vercel.app/api?type=waving&color=0:25D366,100:075E54&height=240&section=header&text=waplus&fontSize=80&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=WhatsApp%20Bot%20Developer%20Toolkit&descAlignY=58&descSize=18"
    alt="Animated waplus banner"
    width="100%"
  />
</p>
<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=25D366&center=true&vCenter=true&width=600&lines=waplus;WhatsApp+Bot+Developer+Toolkit;Typed.+Fast.+Extensible." alt="Animated waplus heading" />
</p>
<p align="center">
  <img src="https://img.shields.io/badge/waplus-v0.3.0-0f766e?style=for-the-badge" alt="waplus v0.3.0" />
  <img src="https://img.shields.io/badge/Baileys-Powered-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Baileys" />
  <img src="https://img.shields.io/badge/Multi--Fork-musteqeem_|_plogme_|_xadon-000?style=for-the-badge" alt="Multi-fork" />
  <img src="https://img.shields.io/badge/TypeScript-First-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tests-vitest-brightgreen?style=for-the-badge" alt="tests" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="MIT" />
</p>

<h1 align="center">waplus</h1>

<p align="center">
  <strong>The premium developer experience layer for WhatsApp bots.</strong><br/>
  Works with <strong>@whiskeysockets/baileys</strong>, <strong>@musteqeem/baileys</strong>, <strong>plogme</strong> and <strong>xadon</strong> forks.<br/>
  Designed so you almost never touch raw Baileys APIs again.
</p>

<p align="center">
  <em>Crafted by <strong>XADON</strong> — not an ordinary developer.</em>
</p>

---

```txt
██╗    ██╗ █████╗ ██████╗ ██╗     ██╗   ██╗███████╗
██║    ██║██╔══██╗██╔══██╗██║     ██║   ██║██╔════╝
██║ █╗ ██║███████║██████╔╝██║     ██║   ██║███████╗
██║███╗██║██╔══██║██╔═══╝ ██║     ██║   ██║╚════██║
╚███╔███╔╝██║  ██║██║     ███████╗╚██████╔╝███████║
 ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝     ╚══════╝ ╚═════╝ ╚══════╝
```

> Baileys gives you the protocol.
> **waplus gives you the product layer.**

---

## Table of contents

- [1. Why waplus exists](#1-why-waplus-exists)
- [2. Install (pick any Baileys fork)](#2-install-pick-any-baileys-fork)
- [3. 60-second bot](#3-60-second-bot)
- [4. Multi-fork compatibility (`src/providers`)](#4-multi-fork-compatibility-srcproviders)
- [5. Premium toolkit (`src/premium`)](#5-premium-toolkit-srcpremium)
  - [5.1 Anti-delete](#51-anti-delete)
  - [5.2 Anti view-once guard](#52-anti-view-once-guard)
  - [5.3 Anti-link / anti-spam](#53-anti-link--anti-spam)
  - [5.4 Welcome & goodbye](#54-welcome--goodbye)
  - [5.5 Auto-read + auto-react](#55-auto-read--auto-react)
  - [5.6 Disappearing messages](#56-disappearing-messages)
  - [5.7 Scheduler](#57-scheduler)
  - [5.8 Bulk sender](#58-bulk-sender)
  - [5.9 Chatbot](#59-chatbot)
  - [5.10 Poll tallying](#510-poll-tallying)
- [6. Premium animations — all 10 (+2 bonus) (`src/anim`)](#6-premium-animations--all-10-2-bonus-srcanim)
- [7. Games, fun & automod (`src/games`)](#7-games-fun--automod-srcgames)
  - [7.1 Games](#71-games)
  - [7.2 Fun packs](#72-fun-packs)
  - [7.3 Automod](#73-automod-caps--flood--banned-words--warnings)
- [8. Use waplus as an API (`src/server`)](#8-use-waplus-as-an-api-srcserver)
  - [8.1 Zero-dependency HTTP server](#81-zero-dependency-http-server-nodehttp-no-express-needed)
  - [8.2 Mount inside Express / Fastify / Hono](#82-mount-inside-express--fastify--hono)
  - [8.3 cURL cookbook](#83-curl-cookbook)
- [9. Calls, profile & chat ops (`src/extra`)](#9-calls-profile--chat-ops-srcextra)
- [10. Encrypted auth vault (`src/extra`)](#10-encrypted-auth-vault-srcextra)
- [11. Webhooks (`src/extra`)](#11-webhooks-srcextra)
- [12. Health monitor (`src/extra`)](#12-health-monitor-srcextra)
- [13. Smart layer — AI bridge, translator, login (`src/extra`)](#13-smart-layer--ai-bridge-translator-login-srcextra)
- [14. Messages — rich senders & receipts](#14-messages--rich-senders--receipts)
- [15. Groups — full moderation toolkit](#15-groups--full-moderation-toolkit)
- [16. Stickers, channels, status, contacts, locations](#16-stickers-channels-status-contacts-locations)
- [17. Commands, guards, pipeline, store, cache](#17-commands-guards-pipeline-store-cache)
- [18. Text formatting](#18-text-formatting)
- [19. JID & phone utilities](#19-jid--phone-utilities)
- [20. Presence and pacing utilities](#20-presence-and-pacing-utilities)
- [21. Auth without QR pain](#21-auth-without-qr-pain)
- [22. HTTP, downloads, infra](#22-http-downloads-infra)
- [23. Scrapers + scraper hub](#23-scrapers--scraper-hub)
- [24. Premium guide & docs](#24-premium-guide--docs)
- [25. Baileys vs waplus](#25-baileys-vs-waplus)
- [26. Upgrading](#26-upgrading)
- [27. Design principles](#27-design-principles)
- [28. Who built this](#28-who-built-this)
- [29. License](#29-license)

---

## 1. Why waplus exists

Baileys is an exceptional low-level WhatsApp Web client. It intentionally stays
close to the wire — JIDs, protos, presence subscriptions, device suffixes.

Every serious bot developer rewrites the same layer on top of it:

| Pain | What developers rewrite every time |
|------|-------------------------------------|
| Phone / JID chaos | Nigerian `080...`, `+234`, LIDs, groups, newsletters |
| Message ergonomics | reply, react, mention, quote, edit, delete, forward |
| Rich sending | images, voice notes, documents, stickers, contacts, locations |
| Presence and pacing | typing indicators, delays, rate limits, online presence |
| Commands | prefixes, aliases, middleware, help menus, cooldowns |
| Groups | admin checks, kick/promote, invites, join requests |
| Channels | follow/unfollow newsletters across Baileys versions |
| Statuses | text/image/video status posts |
| Access control | owner-only, group-only, cooldowns |
| Delivery safety | concurrency + pacing queues |
| HTTP & media | timeouts, retries, bounded downloads |
| Link previews | Open Graph + YouTube/TikTok/GitHub/npm without heavy deps |
| Message history | short-term store with search + anti-delete lookup |
| Text styling | bold, cards, tables, menus, progress bars |
| Animations | loading bars, countdowns, fireworks via message edits |
| Games & fun | dice, trivia, jokes, leaderboards |
| Moderation | banned words, caps, flood, warnings |
| API access | REST surface for PHP/Python/dashboards |

**waplus** is that missing layer — polished, typed, tested, and opinionated
toward production quality. It does **not** replace Baileys. It makes Baileys
feel secondary.

---

## 2. Install (pick any Baileys fork)

Requires **Node.js 18+**. Ships dual **ESM + CommonJS** builds with full
TypeScript declarations.

```bash
# upstream
npm install waplus @whiskeysockets/baileys

# musteqeem fork
npm install waplus @musteqeem/baileys

# plogme provider
npm install waplus plogme-baileys

# xadon provider
npm install waplus @xadon/baileys
```

```bash
pnpm add waplus @whiskeysockets/baileys
```

Baileys forks are **optional peers** — install any one (or more). waplus probes
the live socket structurally (`ev.on` + `sendMessage`), so every fork works
without reinstalling waplus.

---

## 3. 60-second bot

```ts
import makeWASocket, { useMultiFileAuthState } from '@whiskeysockets/baileys'
// any fork works — same code:
// import makeWASocket from '@musteqeem/baileys'
import {
  createRouter, createPipeline, reply, react, getText,
  humanDelay, simulateTyping, shouldReconnect,
  formatNaira, bold, card, ownerOnly, cooldown, asMiddleware,
} from 'waplus'

const { state, saveCreds } = await useMultiFileAuthState('./auth')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)

const OWNER = '2348012345678'
const router = createRouter({ prefixes: ['.', '!', '/'] })

router.use(asMiddleware(cooldown(3), async (ctx, reason) => {
  await reply(sock, ctx.message, reason)
}))

router
  .on({ name: 'ping', aliases: ['p'], description: 'Latency check', category: 'System' }, async (ctx) => {
    await react(sock, ctx.message, '⚡')
    await reply(sock, ctx.message, 'Pong — waplus is alive.')
  })
  .on({ name: 'price', description: 'Format Naira amount', usage: '.price 1500000', category: 'Tools' }, async (ctx) => {
    const amount = Number(ctx.args[0]) || 0
    await reply(sock, ctx.message, card({ Amount: formatNaira(amount) }, 'Price'))
  })

router.on('help', async (ctx) => {
  await reply(sock, ctx.message, router.help('waplus Commands'))
})

const pipeline = createPipeline()
pipeline.use(async (ctx) => {
  if (ctx.message.key.fromMe) return false // ignore own messages
})
pipeline.use(async (ctx) => { await router.handle(ctx.message) })

sock.ev.on('messages.upsert', async ({ messages }) => {
  const msg = messages[0]
  if (!msg?.message) return
  await pipeline.run(msg)
  if (getText(msg).toLowerCase() === 'hello') {
    await simulateTyping(sock, msg.key.remoteJid!)
    await humanDelay()
    await reply(sock, msg, 'Hello. Built with waplus.')
  }
})

sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'close' && shouldReconnect(lastDisconnect)) console.log('Reconnecting…')
})
```

Full walkthrough: [`docs/GUIDE.md`](./docs/GUIDE.md).

---

## 4. Multi-fork compatibility (`src/providers`)

```ts
import {
  SUPPORTED_SOCKET_PACKAGES, // ['@whiskeysockets/baileys', '@musteqeem/baileys', 'plogme-baileys', ...]
  detectSocketProvider,
  isCompatibleSocket,
  assertCompatibleSocket,
  resolveBaileysImport,
  probeSocketCapabilities,
  callForkAlias,
  universalFollowNewsletter,
  universalRequestPairingCode,
} from 'waplus'

// 1. Detect which fork a live socket came from (never throws)
detectSocketProvider(sock) // { id: 'musteqeem' | 'whiskeysockets' | 'plogme' | 'xadon' | 'unknown' | 'custom' }

// 2. Guard any socket before premium helpers
assertCompatibleSocket(sock, 'my-bot-socket')

// 3. Dynamically import the first installed fork (nothing is installed for you)
const { packageName, makeWASocket } = await resolveBaileysImport([
  '@musteqeem/baileys',
  '@whiskeysockets/baileys',
])
console.log('using', packageName)

// 4. Probe fork-renamed methods once, branch cleanly
const caps = probeSocketCapabilities(sock)
if (caps.hasNewsletterFollow) { /* ... */ }

// 5. Fork-tolerant one-liners (newsletter follow + pairing code survive renames)
await universalFollowNewsletter(sock, '120363123456@newsletter')
const code = await universalRequestPairingCode(sock, '2348012345678')
```

---

## 5. Premium toolkit (`src/premium`)

### 5.1 Anti-delete

```ts
import { watchAntiDelete, MessageStore } from 'waplus'

const store = new MessageStore({ maxSize: 2000, ttlMs: 3_600_000 })
// keep the store fed from messages.upsert:
sock.ev.on('messages.upsert', ({ messages }) => {
  for (const m of messages ?? []) store.set(m)
})

const stop = watchAntiDelete(sock, {
  lookup: (chatJid, id) => store.resolveDeleted(chatJid, id), // recovered text
  header: '🗑️ *Anti-delete* — message was deleted',
  forwardTo: undefined, // default: same chat
  onRecovered: ({ chatJid, sender }) => console.log('recovered in', chatJid, 'from', sender),
})
// stop() to disable
```

### 5.2 Anti view-once guard

```ts
import { inspectViewOnce, viewOnceNotice } from 'waplus'

sock.ev.on('messages.upsert', async ({ messages }) => {
  for (const m of messages ?? []) {
    const report = inspectViewOnce(m) // { isViewOnce, type, hasMedia }
    if (report.isViewOnce) {
      await reply(sock, m, viewOnceNotice(getSender(m)))
    }
  }
})
```

### 5.3 Anti-link / anti-spam

```ts
import { isForbiddenLink, antiLinkWarning, extractSuspiciousLinks } from 'waplus'

const OPTS = { allowlist: ['chat.whatsapp.com/your-group', 'yourbrand.com'], action: 'warn' as const }

sock.ev.on('messages.upsert', async ({ messages }) => {
  for (const m of messages ?? []) {
    const text = getText(m)
    if (isForbiddenLink(text, OPTS)) {
      const links = extractSuspiciousLinks(text)
      await reply(sock, m, antiLinkWarning(getSender(m), links[0], OPTS))
      // optionally: await deleteMessage(sock, m) / kickMembers(...)
    }
  }
})
```

### 5.4 Welcome & goodbye

```ts
import { watchGroupGreetings } from 'waplus'

watchGroupGreetings(sock, {
  welcome: '👋 Welcome @{user} to *{group}* — member #{count}! 🎉\n{desc}',
  goodbye: '👋 @{user} left *{group}*. We will miss you!',
  fetchGroupMeta: async (jid) => {
    const meta = await sock.groupMetadata(jid)
    return { subject: meta.subject, desc: (meta as any).desc ?? '', size: meta.participants.length }
  },
})
```

Placeholders: `{user}` (number, auto-mentioned), `{group}`, `{count}`, `{desc}`.

### 5.5 Auto-read + auto-react

```ts
import { watchAutoRead, watchAutoReact } from 'waplus'

watchAutoRead(sock) // blue ticks everywhere except status@broadcast
watchAutoRead(sock, { allowChats: ['2348012345678@s.whatsapp.net'] }) // DMs only
watchAutoReact(sock, '🔥') // react to every incoming message
watchAutoReact(sock, '❤️', (m) => getText(m).includes('love')) // conditional
```

### 5.6 Disappearing messages

```ts
import { setDisappearingMessages, asEphemeral } from 'waplus'

// whole chat disappears after 24h / 7d / 90d / off
await setDisappearingMessages(sock, chatJid, '24h')

// single ephemeral wrapper for raw content
await sock.sendMessage(chatJid, asEphemeral({ conversation: 'self-destructs' }, 86400))
```

### 5.7 Scheduler

```ts
import { createScheduler } from 'waplus'

const jobs = createScheduler(sock)
const id = jobs.schedule(chatJid, '⏰ Standup in 5 minutes!', 5 * 60_000)
jobs.scheduleDaily(chatJid, '🌅 Good morning team!', 7, 30) // 07:30 local daily
jobs.pending() // [{ id, at, chatJid, text }]
jobs.cancel(id)
jobs.cancelAll()
```

### 5.8 Bulk sender

```ts
import { bulkSend } from 'waplus'

const result = await bulkSend(sock, [jid1, jid2, jid3], '🚀 Launch is live!', {
  delayMs: 1500,
  jitterMs: 500,
  buildText: (jid, i) => `Hi! (#${i + 1}) 🚀 Launch is live!`,
  onProgress: ({ index, total, jid, ok }) => console.log(`${index + 1}/${total} ${jid} ${ok ? '✅' : '❌'}`),
  signal: abortController.signal, // cancel mid-run
})
console.log(`sent ${result.sent}/${result.total}, failed: ${result.failed}`)
```

### 5.9 Chatbot

```ts
import { createChatBot } from 'waplus'

const bot = createChatBot(sock, [
  { match: 'price', reply: 'Our plans start at ₦5,000. Type .price 1500000 to format any amount!' },
  { match: /^(hi|hello|hey)$/i, reply: 'Hello! 👋 How can I help?' },
  { match: 'any', reply: 'Sorry, I only answer DMs.', onlyChats: ['2348012345678@s.whatsapp.net'] },
])
bot.add({ match: 'hours', reply: 'Open Mon–Sat, 8am–8pm WAT.' })
bot.stop() // detach listener
```

### 5.10 Poll tallying

```ts
import { tallyPollUpdates, formatPollTally } from 'waplus'

const tally = tallyPollUpdates(pollCreationMsg, pollUpdateMsgs)
// { question, options: [{ name, votes, voters }], totalVotes }
await reply(sock, msg, formatPollTally(tally))
// 📊 *Best day for standup?*
// 1. Monday — *3* votes
// ...
```

---

## 6. Premium animations — all 10 + 2 bonus (`src/anim`)

Every animation sends **one** message, then **edits** it per frame (falls back
to re-sending on forks that reject edits). Frame generators are pure — preview
or test them without a socket.

| # | Name | Helper | Frames fn |
|---|------|--------|-----------|
| 1 | Loading bar | `animLoading` | `loadingBarFrames(width?)` |
| 2 | Typing dots | `animTyping` | `typingDotsFrames(text?, cycles?)` |
| 3 | Rocket launch | `animRocket` | `rocketFrames()` |
| 4 | Dice roll | `animDice` | `diceFrames(final?)` |
| 5 | Spinner ring | `animSpinner` | `spinnerFrames(label?, cycles?)` |
| 6 | Wave surfer | `animWave` | `waveFrames(width?, steps?)` |
| 7 | Matrix rain | `animMatrix` | `matrixFrames(rows?)` |
| 8 | Countdown | `animCountdown` | `countdownFrames(from?)` |
| 9 | Heartbeat | `animHeart` | `heartFrames(beats?)` |
| 10 | Fireworks | `animFireworks` | `fireworksFrames()` |
| 🎁 | Coin flip | `playNamed(sock, jid, 'coin')` | `coinFlipFrames()` |
| 🎁 | Slots | `playNamed(sock, jid, 'slots')` | `slotsFrames()` |

```ts
import {
  animLoading, animRocket, animCountdown, animFireworks,
  playAnimation, playNamed, loadingBarFrames,
} from 'waplus'

// 1-liners — drop into any command handler:
router.on('load', async (ctx) => {
  await animLoading(sock, ctx.message.key.remoteJid!, { intervalMs: 400 })
})
router.on('launch', async (ctx) => {
  await animRocket(sock, ctx.message.key.remoteJid!)
})
router.on('go', async (ctx) => {
  await animCountdown(sock, ctx.message.key.remoteJid!)
  await animFireworks(sock, ctx.message.key.remoteJid!)
})

// Custom frames + full control (mentions, quote, loops, cancel):
await playAnimation(sock, chatJid, loadingBarFrames(16), {
  intervalMs: 300,
  loops: 2,
  quoted: triggerMsg,
  mentions: ['2348012345678@s.whatsapp.net'],
  signal: abortController.signal, // stop early
})
// → { messageId, framesPlayed, stopped }

// Any of the 12 by name:
await playNamed(sock, chatJid, 'matrix', { intervalMs: 500 })
await playNamed(sock, chatJid, 'slots')
```

---

## 7. Games, fun & automod (`src/games`)

### 7.1 Games

```ts
import {
  rollDice, flipCoin, playRps, rpsMessage,
  randomTrivia, formatTrivia, checkTriviaAnswer,
  startGuessGame, guessNumber, createLeaderboard,
} from 'waplus'

// .roll / .roll 20
router.on('roll', async (ctx) => {
  const sides = Number(ctx.args[0]) || 6
  await reply(sock, ctx.message, `🎲 You rolled: *${rollDice(sides)}* (d${sides})`)
})

// .coin
router.on('coin', async (ctx) => {
  await reply(sock, ctx.message, `🪙 ${flipCoin()}!`)
})

// .rps rock | paper | scissors
router.on('rps', async (ctx) => {
  await reply(sock, ctx.message, rpsMessage(ctx.args[0] as any))
})

// trivia — ask, then check the next message with checkTriviaAnswer()
let current = randomTrivia()
await reply(sock, msg, formatTrivia(current))
// user replies "B" → checkTriviaAnswer(current, 'B') → true/false

// number guessing
const game = startGuessGame(1, 100)
const { hint } = guessNumber(game, 42) // 'higher' | 'lower' | 'correct'

// leaderboard (in-memory, per process)
const lb = createLeaderboard()
lb.add(senderJid, 3) // +3 pts
await reply(sock, msg, lb.formatTop())
```

### 7.2 Fun packs

```ts
import { randomQuote, randomJoke, randomFact, eightBall } from 'waplus'

router.on('quote', async (ctx) => reply(sock, ctx.message, randomQuote()))
router.on('joke', async (ctx) => reply(sock, ctx.message, randomJoke()))
router.on('fact', async (ctx) => reply(sock, ctx.message, randomFact()))
router.on('8ball', async (ctx) => reply(sock, ctx.message, eightBall(ctx.text)))
```

### 7.3 Automod (caps / flood / banned words / warnings)

```ts
import { checkMessage, addWarning, resetWarnings, automodNotice } from 'waplus'

const MOD = {
  bannedWords: ['spam', 'scam', 'xxx'],
  maxCapsRatio: 0.7,
  floodWindowMs: 8000,
  floodMax: 5,
  warnLimit: 3,
}

sock.ev.on('messages.upsert', async ({ messages }) => {
  for (const m of messages ?? []) {
    if (m.key.fromMe) continue
    const sender = m.key.participant || m.key.remoteJid!
    const verdict = checkMessage(getText(m), sender, MOD)
    if (!verdict.hit) continue
    // verdict.reasons: ('banned-word' | 'caps' | 'flood')[]
    await reply(sock, m, automodNotice(sender, verdict))
    const { exceeded } = addWarning(sender, MOD.warnLimit)
    if (exceeded) {
      await kickMembers(sock, m.key.remoteJid!, [sender])
      resetWarnings(sender)
    }
  }
})
```

---

## 8. Use waplus as an API (`src/server`)

Turn any connected bot into a **REST API** your website, PHP/Python backend,
cron job or dashboard can call. Zero dependencies — plain `node:http`.

### 8.1 Zero-dependency HTTP server (no Express needed)

```ts
import { createWaPlusServer } from 'waplus'

const { url, close } = await createWaPlusServer(sock, {
  port: 3000,
  host: '127.0.0.1',
  token: 'super-secret', // clients send Authorization: Bearer <token>
})
console.log('waplus API live at', url)
// await close() on shutdown
```

| Method & path | Body | What it does |
|---------------|------|--------------|
| `GET /health` | — | `{ ok, uptimeMs, bot }` |
| `POST /send` | `{ to, text, mentions? }` | send text |
| `POST /image` | `{ to, url, caption? }` | send image |
| `POST /react` | `{ chat, messageId, emoji }` | react to a message |
| `POST /group/kick` | `{ group, members[] }` | remove members |
| `POST /group/invite` | `{ group }` | get invite link |
| `POST /status` | `{ text }` | post a text status |
| `POST /broadcast` | `{ to[], text, delayMs? }` | paced broadcast |

### 8.2 Mount inside Express / Fastify / Hono

```ts
import express from 'express'
import { buildRouteTable } from 'waplus'

const app = express().use(express.json())
const routes = buildRouteTable(sock)

app.post('/wa/send', async (req, res) => {
  const out = await routes['POST /send']({ body: req.body, sock })
  res.status(out.status ?? 200).json(out.data)
})
app.get('/wa/health', async (req, res) => {
  const out = await routes['GET /health']({ body: {}, sock })
  res.json(out.data)
})
app.listen(3000)
```

### 8.3 cURL cookbook

```bash
TOKEN=super-secret
BASE=http://127.0.0.1:3000

curl $BASE/health

curl -X POST $BASE/send \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"to":"2348012345678@s.whatsapp.net","text":"Hello from the API 👋"}'

curl -X POST $BASE/image \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"to":"2348012345678@s.whatsapp.net","url":"https://example.com/pic.jpg","caption":"Fresh drop"}'

curl -X POST $BASE/broadcast \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"to":["23480@s.whatsapp.net","23481@s.whatsapp.net"],"text":"Sale starts Friday!","delayMs":1500}'

curl -X POST $BASE/group/invite \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"group":"120363123456@g.us"}'
```

> Bind `127.0.0.1` for local-only, put a reverse proxy + HTTPS in front for
> public traffic, and always set `token` outside local dev.

---

## 9. Calls, profile & chat ops (`src/extra`)

```ts
import {
  watchCalls, fetchProfile, setProfileName, setBio,
  archiveChat, muteChat, unmuteChat, pinChat, markChatUnread,
  getAvatarUrl, setPresence,
} from 'waplus'

// auto-reject calls + reply with text
watchCalls(sock, {
  autoReject: true,
  rejectText: 'Sorry, this bot does not take calls. Please send a message.',
  onCall: (call, event) => console.log(call.from, event),
})

// profile super-layer (best-effort per fork)
const me = await fetchProfile(sock, '2348012345678@s.whatsapp.net')
// { jid, name, status, pictureUrl }
await setProfileName(sock, 'My Premium Bot')
await setBio(sock, 'Built with waplus ✨')
const avatar = await getAvatarUrl(sock, someJid) // string | null

// chat ops
await archiveChat(sock, jid, true)
await muteChat(sock, jid) // unmuteChat(sock, jid) to undo
await pinChat(sock, jid, true)
await markChatUnread(sock, jid)
await setPresence(sock, jid, 'composing') // available | unavailable | recording | paused
```

---

## 10. Encrypted auth vault (`src/extra`)

Baileys has no encrypted backup story — waplus does (AES-256-GCM, one file).

```ts
import { backupAuthEncrypted, restoreAuthEncrypted } from 'waplus'

// after pairing / QR login:
await backupAuthEncrypted('./auth', './auth-2026-12-05.wavault', 'correct-horse-battery-staple')

// on a new server:
const files = await restoreAuthEncrypted('./auth-2026-12-05.wavault', './auth', 'correct-horse-battery-staple')
console.log(`restored ${files} session files`)
```

> Password must be ≥ 8 chars. Store the vault + password separately.

---

## 11. Webhooks (`src/extra`)

```ts
import { attachWebhook } from 'waplus'

const stop = attachWebhook(sock, {
  url: 'https://your-backend.example.com/wa/events',
  secret: 'webhook-signing-secret',
  events: ['messages', 'connection', 'calls', 'groups'],
  redactText: true, // forward metadata only, no message text
  timeoutMs: 8000,
})
// stop() to detach
```

---

## 12. Health monitor (`src/extra`)

```ts
import { createHealthMonitor } from 'waplus'

const mon = createHealthMonitor(sock, {
  baseDelayMs: 2000,
  maxDelayMs: 60000,
  maxAttempts: Infinity,
  onState: ({ connection, attempt, uptimeMs }) => console.log(connection, attempt, uptimeMs),
})

sock.ev.on('connection.update', async ({ connection, lastDisconnect }) => {
  if (connection === 'close' && mon.shouldReconnectAfter()) {
    await new Promise((r) => setTimeout(r, mon.nextDelayMs()))
    // ... reconnect your socket here
  }
})
mon.uptimeMs() // ms since monitor start
mon.stop()
```

---

## 13. Smart layer — AI bridge, translator, login (`src/extra`)

```ts
import { attachAIBridge, attachTranslator, prettyPairingCode, loginHint } from 'waplus'

// bring ANY backend (OpenAI / Gemini / local model) — waplus handles routing
attachAIBridge(sock, {
  generate: async (prompt, { chatJid, sender }) => {
    const res = await fetch('https://api.example.com/chat', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    }).then((r) => r.json())
    return res.text
  },
  prefix: '.ai',       // ".ai explain this" — omit prefix to answer all DMs
  allowGroups: false,  // anti-spam default
  maxPromptChars: 2000,
  fallback: '⚠️ AI is unavailable right now.',
})

// !tr <lang> <text> using your translator API
attachTranslator(sock, {
  translate: async (text, lang) => myTranslateApi(text, lang),
  prefix: '!tr', // "!tr es hello world"
})

prettyPairingCode('abcd1234') // 'ABCD-1234'
console.log(loginHint('pairing')) // phone-side instructions
console.log(loginHint('qr'))
```

---

## 14. Messages — rich senders & receipts

```ts
import {
  sendImage, sendVideo, sendVoiceNote, sendDocument,
  getQuotedText, isBotMentioned, mentionAll, broadcast, markRead,
} from 'waplus'

await sendImage(sock, jid, { url: 'https://example.com/pic.jpg' }, { caption: 'Look at this' })
await sendVideo(sock, jid, videoBuffer, { caption: 'Demo', gif: true })
await sendVoiceNote(sock, jid, audioBuffer)
await sendDocument(sock, jid, pdfBuffer, { fileName: 'menu.pdf', mimetype: 'application/pdf' })

const quoted = getQuotedText(msg) // "" when not a reply
if (isBotMentioned(msg, botJid)) await reply(sock, msg, 'You called?')
await markRead(sock, msg)

// tag-all + broadcast with pacing
await mentionAll(sock, groupJid, 'Meeting in 5 mins!', participantJids)
await broadcast(sock, [jid1, jid2], 'Broadcast from waplus', { delayMs: 800 })
```

---

## 15. Groups — full moderation toolkit

```ts
import {
  isSenderAdmin, isBotAdmin, kickMembers, promoteAdmins,
  updateSubject, getInviteLink, approveJoinRequest, groupInfoCard,
} from 'waplus'

router.on({ name: 'kick', description: 'Kick a member' }, async (ctx) => {
  if (!(await isSenderAdmin(sock, ctx.message))) return reply(sock, ctx.message, 'Admins only.')
  if (!(await isBotAdmin(sock, ctx.message.key.remoteJid!))) return reply(sock, ctx.message, 'Make me admin first.')
  await kickMembers(sock, ctx.message.key.remoteJid!, ctx.args) // JIDs or numbers
  await reply(sock, ctx.message, 'Done.')
})

router.on('info', async (ctx) => {
  await reply(sock, ctx.message, await groupInfoCard(sock, ctx.message.key.remoteJid!))
})

const link = await getInviteLink(sock, groupJid) // https://chat.whatsapp.com/…
```

---

## 16. Stickers, channels, status, contacts, locations

```ts
import {
  sendStickerFromUrl, replySticker,
  followNewsletter, sendToChannel,
  sendStatusText, sendStatusImage,
  sendContact, sendLocation, sendLiveLocation,
  blockUser,
} from 'waplus'

// Stickers with validation (keeps you under ~1MB, errors are human-readable)
await sendStickerFromUrl(sock, chatJid, 'https://example.com/funny.png')
await replySticker(sock, msg, webpBuffer, { pack: 'My Pack', author: 'XADON' })

// Channels without version roulette
await followNewsletter(sock, '120363123456@newsletter')
await sendToChannel(sock, '120363123456@newsletter', 'New drop is live 🔥')

// Statuses
await sendStatusText(sock, 'waplus 0.3.0 is out')
await sendStatusImage(sock, { url: 'https://example.com/banner.jpg' }, 'Launch day')

// Contacts & locations
await sendContact(sock, chatJid, '08012345678', 'Adaeze', { org: 'waplus' })
await sendLocation(sock, chatJid, 6.5244, 3.3792, { name: 'Lagos', address: 'Nigeria' })

// Privacy
await blockUser(sock, spammerJid)
```

---

## 17. Commands, guards, pipeline, store, cache

```ts
import {
  ownerOnly, cooldown, groupOnly, composeGuards, asMiddleware, minArgs,
  createPipeline, MessageStore, LruCache,
} from 'waplus'

router.use(asMiddleware(cooldown(5), async (ctx, reason) => reply(sock, ctx.message, reason)))
router.use(asMiddleware(
  composeGuards(groupOnly, minArgs(1, '.ban @user')),
  async (ctx, reason) => reply(sock, ctx.message, reason),
))

const store = new MessageStore({ maxSize: 2000, ttlMs: 60 * 60 * 1000 })
store.set(msg)
store.search('invoice')        // keyword search over recent cache
store.byChat(chatJid, 20)      // last 20 in one chat
store.resolveDeleted(chat, id) // anti-delete lookup

const linkCache = new LruCache<string>({ maxSize: 500, ttlMs: 10 * 60 * 1000 })
const preview = await linkCache.getOrFetch(url, () => scrapePreviewCard(url))
```

---

## 18. Text formatting

```ts
import { bold, card, table, menu, progressBar, escape, header } from 'waplus'

await reply(sock, msg, header('Weekly Report'))
await reply(sock, msg, table([['Plan', 'Price'], ['Starter', '₦5,000'], ['Pro', '₦15,000']]))
await reply(sock, msg, menu('Bot Menu', {
  General: ['.ping — latency', '.help — this menu'],
  Tools: ['.price 1500000 — Naira format', '.dl <url> — preview a link'],
}, 'waplus 0.3.0 • by XADON'))

// Never let user input break your formatting:
await reply(sock, msg, `You said: ${escape(userInput)}`)
```

---

## 19. JID & phone utilities

```ts
import { normalizePhone, toUserJid, formatPhone, isSameUser, toMentions } from 'waplus'

normalizePhone('08012345678') // { e164: '2348012345678', jid: '2348012345678@s.whatsapp.net', ... }
toUserJid('0803 123 4567')    // '2348031234567@s.whatsapp.net'
formatPhone('2348012345678')  // '+234 801 234 5678'
isSameUser(a, b)              // true even across LID/device suffixes
toMentions(['2348012345678']) // ['2348012345678@s.whatsapp.net']
```

---

## 20. Presence and pacing utilities

These helpers support user-experience pacing; they do not disguise automation
or prevent account enforcement. Use them only within the applicable platform rules.

```ts
import { humanReply, goOnline, goOffline, typingDurationFor, createRateLimiter } from 'waplus'

await humanReply(sock, jid, longReplyText)

// Or compose it yourself:
await goOnline(sock, jid)
await simulateTyping(sock, jid, typingDurationFor('Let me check that for you…'))
await goOffline(sock, jid)

// Serialize outbound sends (min 1.5s between messages)
const sendSafe = createRateLimiter(1500)
await sendSafe(() => reply(sock, msg, 'One at a time.'))
```

---

## 21. Auth without QR pain

```ts
import { requestPairingCode, formatPairingCode } from 'waplus'

// Instead of scanning a QR on a server:
const raw = await requestPairingCode(sock, '2348012345678')
console.log('Enter this on your phone: WhatsApp → Linked devices → Link with phone number')
console.log(formatPairingCode(raw)) // ABCD-1234
```

---

## 22. HTTP, downloads, infra

```ts
import { request, createApiClient, downloadUrlToFile, DeliveryQueue, TypedEventBus, createLogger } from 'waplus'

const api = createApiClient({ baseUrl: 'https://api.example.com', timeoutMs: 10_000, retries: 2 })
const user = await api.get('/users/1')

const file = await downloadUrlToFile('https://example.com/report.pdf', { directory: './downloads' })

const queue = new DeliveryQueue({ concurrency: 2, intervalMs: 1200 })
await queue.add(() => send(sock, jid, 'Paced delivery'))

const log = createLogger('info', 'bot')
log.info('Bot started')
```

---

## 23. Scrapers + scraper hub

WaPlus ships lightweight public-metadata helpers without puppeteer, cheerio, or
jsdom. See [`docs/SCRAPERS.md`](./docs/SCRAPERS.md) and [`docs/INTEGRATIONS.md`](./docs/INTEGRATIONS.md).

```ts
import {
  scrapeOpenGraph, scrapeArticle, scrapeYouTube, scrapeTikTok,
  scrapeGitHubRepo, scrapeNpm, scrapePreviewCard, previewCard,
} from 'waplus'

const og = await scrapeOpenGraph('https://example.com/post')
const article = await scrapeArticle('https://example.com/blog/hello')
const yt = await scrapeYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
const repo = await scrapeGitHubRepo('WhiskeySockets', 'Baileys')
const pkg = await scrapeNpm('waplus')
await reply(sock, msg, await scrapePreviewCard(link))
```

Bounded hub with caching, timeouts and lifecycle events:

```ts
import { createWaPlusScraperHub } from 'waplus'

const hub = createWaPlusScraperHub({ concurrency: 4, timeoutMs: 10_000 })
const result = await hub.run('open-graph', { url }, { cacheKey: `og:${url}` })
if (result.ok) await reply(sock, msg, previewCard(result.value))
```

Supplied third-party archive entries remain catalog-only metadata
(`suppliedScraperCatalog`, `available: false`) — review rights/security/terms
before implementing any as an application-owned plugin.

---

## 24. Premium guide & docs

| Doc | What you get |
|-----|--------------|
| [`docs/GUIDE.md`](./docs/GUIDE.md) | Zero → production bot: project setup, auth (QR + pairing), router, guards, groups, scrapers, stickers, channels, statuses, anti-delete, deployment checklist |
| [`docs/SCRAPERS.md`](./docs/SCRAPERS.md) | Scraper deep-dive: function reference, caching, WhatsApp card patterns, limits |
| [`CHANGELOG.md`](./CHANGELOG.md) | Release history |
| [`docs/INTEGRATIONS.md`](./docs/INTEGRATIONS.md) | Supplied scraper inventory, rights review, adapter guidance |
| [`docs/SECURITY.md`](./docs/SECURITY.md) | SSRF, privacy, safe use, release checklist |
| [`docs/SCRAPER-ENGINEERING.md`](./docs/SCRAPER-ENGINEERING.md) | Hub operations, concurrency, cache, observability, tests |

---

## 25. Baileys vs waplus

Same task — human-paced image reply with a mention, from a parsed command:

**Raw Baileys (~45 lines):** manual JID normalization, manual prefix parsing,
manual presence subscribe/compose/pause, manual mentions array, manual delay
math, manual error handling.

**waplus (7 lines):**

```ts
router.on({ name: 'promo', description: 'Send promo image' }, async (ctx) => {
  await humanReply(sock, ctx.message.key.remoteJid!, 'Here is our new menu 👇')
  await sendImage(sock, ctx.message.key.remoteJid!, { url: MENU_URL }, {
    caption: `Hello ${mentionTag(ctx.sender)} — fresh today!`,
    mentions: [ctx.sender],
  })
})
```

That's the whole thesis: **Baileys is the engine. waplus is the cockpit.**

---

## 26. Upgrading

```bash
npm install waplus@0.3.0
```

- 0.2.0 → 0.3.0: Baileys peers became optional; new `providers` + `premium` + `extra` modules, plus new `anim`, `games`, `server` modules. No breaking changes.
- Scraper URL validation stays strict (HTTP/S only, no embedded credentials, private-target preflight). Handle `resolveShortUrl` errors explicitly.

---

## 27. Design principles

1. **Baileys remains the engine** — waplus never forks or replaces it.
2. **Every fork welcome** — whiskeysockets, musteqeem, plogme, xadon via one structural layer.
3. **Zero heavy lock-in** — use only what you need; zero-dep server, pure frame generators, offline fun packs.
4. **TypeScript-first**, fully usable from plain JavaScript.
5. **Production defaults** — timeouts, retries, bounded downloads, pacing, encrypted vaults.
6. **Nigeria & Africa aware** — phone handling and money formatting that respect local reality.
7. **Beautiful DX** — clean names, excellent types, helpful errors.

---

## 28. Who built this

**musteqeem aka future scientist — XADONITE**

Not a template. Not a tutorial copy-paste. A deliberate, opinionated toolkit
built by someone who understands both the protocol and the product.

---

## 29. License

MIT © **XADONITE**

---

<p align="center">
  <strong>Baileys is the engine.<br/>waplus is the cockpit.</strong>
</p>

<p align="center">
  Ship bots that feel premium.
</p>
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:25D366,100:3178C6&text=Built+by+Musteqeem&fontSize=28&fontColor=ffffff&animation=twinkling" alt="Animated footer" />
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://capsule-render.vercel.app/api?type=rect&color=0:075E54,50:128C7E,100:25D366&height=140&section=footer&text=Built%20for%20WhatsApp%20Bots&fontSize=32&fontColor=FFFFFF&animation=twinkling" />
    <img src="https://capsule-render.vercel.app/api?type=rect&color=0:075E54,50:128C7E,100:25D366&height=140&section=footer&text=Built%20for%20WhatsApp%20Bots&fontSize=32&fontColor=FFFFFF&animation=twinkling" alt="Built for WhatsApp Bots" width="100%" />
  </picture>
</p>
