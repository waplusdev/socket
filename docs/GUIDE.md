# WaPlus Premium Guide — 0.3.0

> Zero → production WhatsApp bot. Follow top to bottom; skip what you know.

---

## 1. Setup

```bash
mkdir my-bot && cd my-bot
npm init -y
npm install waplus @whiskeysockets/baileys
npm install -D typescript tsx @types/node
npx tsc --init --module nodenext --target es2022 --strict
```

`bot.ts` skeleton:

```ts
import makeWASocket, { useMultiFileAuthState, fetchLatestBaileysVersion } from '@whiskeysockets/baileys'
import { shouldReconnect, getDisconnectReason, ensureAuthDir, createLogger } from 'waplus'

const log = createLogger('info', 'bot')

async function main() {
  await ensureAuthDir('./auth')
  const { version } = await fetchLatestBaileysVersion()
  const { state, saveCreds } = await useMultiFileAuthState('./auth')
  const sock = makeWASocket({ auth: state, version, printQRInTerminal: true })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) log.info('Scan the QR in your terminal')
    if (connection === 'close') {
      log.warn(getDisconnectReason(lastDisconnect))
      if (shouldReconnect(lastDisconnect)) main()
    }
    if (connection === 'open') log.info('Connected ✅')
  })
  wireMessages(sock)
}
main()
```

---

## 2. Auth: QR vs pairing code

**QR (local dev):** `printQRInTerminal: true` — scan with phone.

**Pairing code (servers — no screen):**

```ts
import { requestPairingCode, formatPairingCode } from 'waplus'

// After creating sock WITHOUT an authenticated session:
const code = await requestPairingCode(sock, '2348012345678')
console.log('On phone: WhatsApp → Settings → Linked devices → Link with phone number')
console.log(formatPairingCode(code)) // e.g. ABCD-1234
```

Back up sessions before deploys: `await backupAuthDir('./auth')`.

---

## 3. The message pipeline (your bot's front door)

```ts
import { createPipeline, createRouter, isMeaningfulMessage, MessageStore } from 'waplus'

const store = new MessageStore({ maxSize: 3000, ttlMs: 60 * 60 * 1000 })
const pipeline = createPipeline()

// 1. Drop noise (status, protocol, reactions)
pipeline.use(async (ctx) => isMeaningfulMessage(ctx.message))
// 2. Ignore yourself
pipeline.use(async (ctx) => !ctx.message.key.fromMe)
// 3. Cache everything (powers anti-delete + search later)
pipeline.use(async (ctx) => { store.set(ctx.message); return true })
// 4. Route commands
pipeline.use(async (ctx) => { await router.handle(ctx.message) })

sock.ev.on('messages.upsert', async ({ messages }) => {
  for (const m of messages) await pipeline.run(m)
})
```

> Middleware returns `false` to stop the chain. Order matters: filters first, cache second, router last.

---

## 4. Commands that feel premium

```ts
import { createRouter, reply, react, getText, bold, menu } from 'waplus'

const router = createRouter({ prefixes: ['.', '!', '/'] })

router
  .on({ name: 'ping', aliases: ['p'], description: 'Latency check', category: 'General' }, async (ctx) => {
    const t0 = Date.now()
    await react(sock, ctx.message, '⚡')
    await reply(sock, ctx.message, `Pong • ${Date.now() - t0}ms`)
  })
  .on({ name: 'help', description: 'Show this menu', category: 'General' }, async (ctx) => {
    await reply(sock, ctx.message, router.help('🤖 My Bot'))
  })

// Custom menu with your branding:
router.on('menu', async (ctx) => {
  await reply(sock, ctx.message, menu('🤖 My Bot', {
    General: ['.ping — check speed', '.help — command list'],
    Tools: ['.dl <url> — link preview', '.yt <url> — video info'],
    Group: ['.kick @user — remove member', '.info — group stats'],
  }, 'Prefix: . ! / • by XADON'))
})
```

### 4.1 Guards (permissions without if-spam)

```ts
import { ownerOnly, cooldown, groupOnly, composeGuards, asMiddleware, minArgs } from 'waplus'

const OWNER = ['2348012345678']

// Global: 3s cooldown on everything
router.use(asMiddleware(cooldown(3), async (ctx, reason) => reply(sock, ctx.message, reason)))

// Compose: group-only + needs an argument
const modOnly = composeGuards(groupOnly, minArgs(1, '.kick @user'))
router.use(asMiddleware(async (ctx) => (ctx.command === 'kick' ? modOnly(ctx) : true),
  async (ctx, reason) => reply(sock, ctx.message, reason)))

// Owner gate inline:
router.on('restart', async (ctx) => {
  const check = ownerOnly(OWNER)(ctx)
  if (check !== true) return reply(sock, ctx.message, check)
  await reply(sock, ctx.message, 'Restarting…')
})
```

---

## 5. Human behavior (don't get flagged)

```ts
import { humanReply, goOnline, simulateTyping, typingDurationFor, humanDelay } from 'waplus'

// Easiest correct pattern:
await humanReply(sock, jid, textToSend) // read-pause → typing scaled to length → ready
await reply(sock, msg, textToSend)

// Manual control:
await goOnline(sock, jid)
await simulateTyping(sock, jid, typingDurationFor(textToSend))
await reply(sock, msg, textToSend)
```

Rules of thumb: `humanDelay(800, 2500)` between steps, `createRateLimiter(1500)` around broadcasts, never send 10 messages in the same tick.

---

## 6. Groups: the moderation playbook

```ts
import {
  isSenderAdmin, isBotAdmin, kickMembers, promoteAdmins, demoteAdmins,
  getInviteLink, groupInfoCard, getText,
} from 'waplus'

router.on('kick', async (ctx) => {
  if (!ctx.isGroup) return reply(sock, ctx.message, 'Groups only.')
  if (!(await isSenderAdmin(sock, ctx.message))) return reply(sock, ctx.message, 'Admins only.')
  if (!(await isBotAdmin(sock, ctx.message.key.remoteJid!))) return reply(sock, ctx.message, 'Make me admin first 🙏')
  const targets = ctx.args // validate these are real member JIDs/numbers in production
  await kickMembers(sock, ctx.message.key.remoteJid!, targets)
  await reply(sock, ctx.message, 'Removed ✅')
})

router.on('link', async (ctx) => {
  await reply(sock, ctx.message, `Invite: ${await getInviteLink(sock, ctx.message.key.remoteJid!)}`)
})

router.on('ginfo', async (ctx) => {
  await reply(sock, ctx.message, await groupInfoCard(sock, ctx.message.key.remoteJid!))
})
```

---

## 7. Scrapers in production (caching is mandatory)

```ts
import { scrapePreviewCard, scrapeYouTube, LruCache, extractUrls } from 'waplus'

const previewCache = new LruCache<string>({ maxSize: 500, ttlMs: 10 * 60 * 1000 })

router.on('dl', async (ctx) => {
  const urls = extractUrls(ctx.argString)
  if (!urls.length) return reply(sock, ctx.message, 'Usage: .dl <link>')
  const card = await previewCache.getOrFetch(urls[0], () => scrapePreviewCard(urls[0]))
  await reply(sock, ctx.message, card)
})

router.on('yt', async (ctx) => {
  const info = await scrapeYouTube(ctx.args[0])
  await reply(sock, ctx.message, `*${info.title}*\n✍️ ${info.author}\n🔗 https://youtu.be/${info.videoId}`)
})
```

---

## 8. Stickers, statuses, channels

```ts
import { sendStickerFromUrl, sendStatusText, followNewsletter, sendToChannel } from 'waplus'

router.on('sticker', async (ctx) => {
  if (!ctx.args[0]) return reply(sock, ctx.message, 'Usage: .sticker <image-url>')
  await sendStickerFromUrl(sock, ctx.message.key.remoteJid!, ctx.args[0])
})

// Owner-only broadcast to your channel:
router.on('announce', async (ctx) => {
  await sendToChannel(sock, process.env.CHANNEL_JID!, ctx.argString)
})

// Daily status (run from cron):
await sendStatusText(sock, 'Good morning ☀️ New prices are live — type .menu')
```

---

## 9. Anti-delete (the crowd favorite)

```ts
// store.set() already runs in the pipeline (§3). Now catch deletions:
sock.ev.on('messages.update', async (updates) => {
  for (const u of updates) {
    if ((u.update as any)?.message === null) { // Baileys tombstone = deleted
      const original = store.resolveDeleted(u.key.remoteJid!, u.key.id!)
      if (original) {
        await sock.sendMessage(ADMIN_JID, { text: `🗑️ Deleted message recovered:\n${getText(original)}` })
      }
    }
  }
})
```

---

## 10. Deployment checklist

- [ ] `backupAuthDir('./auth')` before every deploy; persist `./auth` on disk (volume), never in git.
- [ ] Pairing-code flow for headless servers (§2); QR only for local dev.
- [ ] `NODE_ENV=production`, process manager (pm2/systemd), auto-restart on `shouldReconnect === true`, alert on `loggedOut`.
- [ ] Rate limits: `DeliveryQueue({ concurrency: 2, intervalMs: 1200 })` for broadcasts; cooldowns on all public commands.
- [ ] Cache scrapers (`LruCache`) — never hit the network twice for the same link in 10 minutes.
- [ ] Guard `kick/promote/block` behind `ownerOnly` + `isBotAdmin` checks.
- [ ] Log with `createLogger`, ship `dist/` built from `npm run build`.

---

*Next: [`SCRAPERS.md`](./SCRAPERS.md) for the full scraper reference · [`../README.md`](../README.md) for the capability map.*
