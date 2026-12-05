/**
 * waplus — Use waplus as an API (0.3.0)
 * ─────────────────────────────────────────────────────────────
 * Turn any connected socket into an HTTP API with ZERO dependencies.
 *
 * Two flavours:
 *  1. `createWaPlusServer(sock)` — tiny node:http REST server. Perfect for
 *     PHP/Python/Go frontends, cron jobs, dashboards, no-code tools.
 *  2. `buildRouteTable(sock)` — framework-agnostic handler map you can mount
 *     inside Express / Fastify / Hono / Elysia yourself.
 *
 * Endpoints (JSON in, JSON out):
 *   GET  /health            → { ok, uptimeMs, bot }
 *   POST /send              → { to, text, mentions? }
 *   POST /image             → { to, url, caption? }
 *   POST /react             → { chat, messageId, emoji }
 *   POST /group/kick        → { group, members[] }
 *   POST /group/invite      → { group }
 *   POST /status            → { text }
 *   POST /broadcast         → { to[], text, delayMs? }
 *
 * Auth: pass `token` — clients must send `Authorization: Bearer <token>`.
 */

import { createServer, type IncomingMessage, type ServerResponse, type Server } from 'node:http'

export type AnySock = any

export interface ApiServerOptions {
  port?: number // default 3000
  host?: string // default 127.0.0.1
  token?: string // Bearer token; disabled when omitted (local-dev only!)
  onLog?: (line: string) => void
}

export interface RouteContext {
  body: any
  sock: AnySock
}

type Handler = (ctx: RouteContext) => Promise<{ status?: number; data: any }>

function ok(data: any, status = 200) {
  return { status, data }
}

function botJid(sock: AnySock): string | null {
  const id: string | undefined = sock?.user?.id
  if (!id) return null
  return id.includes('@') ? id : `${id}@s.whatsapp.net`
}

/** Framework-agnostic route table — mount anywhere. */
export function buildRouteTable(sock: AnySock): Record<string, Handler> {
  const startedAt = Date.now()
  return {
    'GET /health': async () => ok({ ok: true, uptimeMs: Date.now() - startedAt, bot: botJid(sock) }),
    'POST /send': async ({ body }) => {
      if (!body?.to || !body?.text) return { status: 400, data: { ok: false, error: 'Need { to, text }' } }
      const res = await sock.sendMessage(body.to, { text: body.text, mentions: body.mentions })
      return ok({ ok: true, id: res?.key?.id })
    },
    'POST /image': async ({ body }) => {
      if (!body?.to || !body?.url) return { status: 400, data: { ok: false, error: 'Need { to, url, caption? }' } }
      const res = await sock.sendMessage(body.to, { image: { url: body.url }, caption: body.caption })
      return ok({ ok: true, id: res?.key?.id })
    },
    'POST /react': async ({ body }) => {
      if (!body?.chat || !body?.messageId) return { status: 400, data: { ok: false, error: 'Need { chat, messageId, emoji }' } }
      await sock.sendMessage(body.chat, { react: { text: body.emoji ?? '❤️', key: { remoteJid: body.chat, id: body.messageId } } })
      return ok({ ok: true })
    },
    'POST /group/kick': async ({ body }) => {
      if (!body?.group || !Array.isArray(body?.members)) return { status: 400, data: { ok: false, error: 'Need { group, members[] }' } }
      const res = await sock.groupParticipantsUpdate(body.group, body.members, 'remove')
      return ok({ ok: true, res })
    },
    'POST /group/invite': async ({ body }) => {
      if (!body?.group) return { status: 400, data: { ok: false, error: 'Need { group }' } }
      const code = await sock.groupInviteCode(body.group)
      return ok({ ok: true, link: `https://chat.whatsapp.com/${code}` })
    },
    'POST /status': async ({ body }) => {
      if (!body?.text) return { status: 400, data: { ok: false, error: 'Need { text }' } }
      await sock.sendMessage('status@broadcast', { text: body.text })
      return ok({ ok: true })
    },
    'POST /broadcast': async ({ body }) => {
      if (!Array.isArray(body?.to) || !body?.text) return { status: 400, data: { ok: false, error: 'Need { to[], text, delayMs? }' } }
      const delayMs = Math.max(0, Number(body.delayMs ?? 1000))
      let sent = 0
      for (const jid of body.to) {
        try {
          await sock.sendMessage(jid, { text: body.text })
          sent++
        } catch {
          /* count failures silently, report total */
        }
        if (delayMs) await new Promise((r) => setTimeout(r, delayMs))
      }
      return ok({ ok: true, sent, total: body.to.length })
    },
  }
}

function readBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve) => {
    let raw = ''
    req.on('data', (c) => {
      raw += c
      if (raw.length > 2_000_000) req.destroy()
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        resolve({})
      }
    })
    req.on('error', () => resolve({}))
  })
}

/**
 * Start the zero-dependency HTTP API around a live socket.
 * Returns `{ url, close }`.
 */
export async function createWaPlusServer(sock: AnySock, opts: ApiServerOptions = {}): Promise<{ url: string; server: Server; close: () => Promise<void> }> {
  const routes = buildRouteTable(sock)
  const log = opts.onLog ?? (() => undefined)
  const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost')
      const key = `${req.method} ${url.pathname}`
      res.setHeader('content-type', 'application/json')
      if (opts.token) {
        const auth = req.headers.authorization ?? ''
        if (auth !== `Bearer ${opts.token}`) {
          res.statusCode = 401
          res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
          return
        }
      }
      const handler = routes[key]
      if (!handler) {
        res.statusCode = 404
        res.end(JSON.stringify({ ok: false, error: 'Not found', routes: Object.keys(routes) }))
        return
      }
      const body = req.method === 'POST' ? await readBody(req) : {}
      const out = await handler({ body, sock })
      res.statusCode = out.status ?? 200
      res.end(JSON.stringify(out.data))
    } catch (err) {
      res.statusCode = 500
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: (err as Error)?.message ?? 'Internal error' }))
      log(`[waplus-api] ${String(err)}`)
    }
  })
  const host = opts.host ?? '127.0.0.1'
  const port = opts.port ?? 3000
  await new Promise<void>((resolve) => server.listen(port, host, resolve))
  return {
    url: `http://${host}:${port}`,
    server,
    close: () => new Promise((resolve, reject) => server.close((e) => (e ? reject(e) : resolve()))),
  }
}
