/**
 * waplus — Calls, profile, chat-ops, vault, webhooks, health & smart layers (0.3.0)
 * Fork-agnostic (`AnySock = any`) premium + exclusive features Baileys lacks.
 */

export type AnySock = any

// ── Calls ────────────────────────────────────────────────────

export type CallEvent = 'offer' | 'accept' | 'reject' | 'timeout' | 'terminate' | string

export interface IncomingCall {
  id: string
  from: string
  isVideo: boolean
  isGroup: boolean
  timestamp: number
  raw: any
}

export function parseCallEvent(node: any): IncomingCall | null {
  if (!node) return null
  const call = node?.call ?? node
  if (!call?.from || !call?.id) return null
  return {
    id: String(call.id),
    from: String(call.from),
    isVideo: Boolean(call.isVideo),
    isGroup: String(call.from).endsWith('@g.us'),
    timestamp: Number(call?.t ?? Date.now() / 1000),
    raw: node,
  }
}

export interface CallGuardOptions {
  /** Auto-reject incoming voice/video calls. Default true. */
  autoReject?: boolean
  /** Text sent to the caller after rejection. */
  rejectText?: string
  /** Called for every parsed call event. */
  onCall?: (call: IncomingCall, event: CallEvent) => void
}

/** Watch call events; optionally auto-reject + reply (premium anti-disturb). */
export function watchCalls(sock: AnySock, opts: CallGuardOptions = {}): () => void {
  const handler = async (events: any) => {
    for (const node of events ?? []) {
      try {
        const call = parseCallEvent(node?.call ?? node)
        if (!call) continue
        const event: CallEvent = node?.status ?? node?.call?.status ?? 'offer'
        opts.onCall?.(call, event)
        if ((opts.autoReject ?? true) && (event === 'offer' || node?.call)) {
          try {
            await sock.rejectCall?.(call.id, call.from).catch(() => undefined)
            // Fallback for forks without rejectCall:
            if (typeof sock.rejectCall !== 'function') {
              await sock.sendMessage?.(call.from, { text: '❌ Call rejected by bot policy.' }).catch(() => undefined)
            }
          } catch {
            /* noop */
          }
          if (opts.rejectText) {
            await sock.sendMessage?.(call.from, { text: opts.rejectText }).catch(() => undefined)
          }
        }
      } catch {
        /* noop */
      }
    }
  }
  sock?.ev?.on('call', handler)
  return () => {
    try {
      sock?.ev?.off('call', handler)
    } catch {
      /* noop */
    }
  }
}

// ── Profile ──────────────────────────────────────────────────

export interface ProfileInfo {
  jid: string
  name?: string
  status?: string
  pictureUrl?: string | null
}

/** Fetch display name + status + avatar in one call (best-effort per fork). */
export async function fetchProfile(sock: AnySock, jid: string): Promise<ProfileInfo> {
  const info: ProfileInfo = { jid }
  try {
    info.name = await sock.getContactById?.(jid)?.then?.((c: any) => c?.name ?? c?.notify).catch(() => undefined)
  } catch {
    /* noop */
  }
  try {
    const statuses = await sock.fetchStatus?.(jid).catch(() => undefined)
    const first = Array.isArray(statuses) ? statuses[0] : statuses
    info.status = first?.status ?? (typeof first === 'string' ? first : undefined)
  } catch {
    /* noop */
  }
  try {
    info.pictureUrl = await sock.profilePictureUrl?.(jid, 'image').catch(() => null)
  } catch {
    info.pictureUrl = null
  }
  return info
}

/** Set bot display name (fork-tolerant). */
export async function setProfileName(sock: AnySock, name: string): Promise<void> {
  if (!name?.trim()) throw new TypeError('[waplus] name is required')
  if (typeof sock.updateProfileName === 'function') return sock.updateProfileName(name.trim())
  if (typeof sock.setDisplayName === 'function') return sock.setDisplayName(name.trim())
  throw new Error('[waplus] This socket fork has no profile-name API')
}

/** Set bot bio/status text (fork-tolerant). */
export async function setBio(sock: AnySock, status: string): Promise<void> {
  if (typeof sock.updateProfileStatus === 'function') return sock.updateProfileStatus(status)
  throw new Error('[waplus] This socket fork has no profile-status API')
}

// ── Chat ops (archive / mute / pin / labels) ─────────────────

export async function archiveChat(sock: AnySock, jid: string, archive = true): Promise<void> {
  if (typeof sock.chatModify !== 'function') throw new Error('[waplus] chatModify not supported by this fork')
  await sock.chatModify({ archive }, jid)
}

export async function muteChat(sock: AnySock, jid: string, muteMs = 7 * 24 * 3600 * 1000): Promise<void> {
  if (typeof sock.chatModify !== 'function') throw new Error('[waplus] chatModify not supported by this fork')
  await sock.chatModify({ mute: muteMs }, jid)
}

export async function unmuteChat(sock: AnySock, jid: string): Promise<void> {
  if (typeof sock.chatModify !== 'function') throw new Error('[waplus] chatModify not supported by this fork')
  await sock.chatModify({ mute: null }, jid)
}

export async function pinChat(sock: AnySock, jid: string, pin = true): Promise<void> {
  if (typeof sock.chatModify !== 'function') throw new Error('[waplus] chatModify not supported by this fork')
  await sock.chatModify({ pin }, jid)
}

/** Mark a chat unread (supported on most forks; noop-safe). */
export async function markChatUnread(sock: AnySock, jid: string): Promise<boolean> {
  try {
    await sock.chatModify({ markRead: false, lastMessages: [] }, jid)
    return true
  } catch {
    return false
  }
}

/** Fetch avatar URL with safe null fallback. */
export async function getAvatarUrl(sock: AnySock, jid: string): Promise<string | null> {
  try {
    return (await sock.profilePictureUrl(jid, 'image')) ?? null
  } catch {
    return null
  }
}

/** Presence helper: online / offline / typing / paused (fork-safe). */
export async function setPresence(
  sock: AnySock,
  jid: string,
  presence: 'available' | 'unavailable' | 'composing' | 'recording' | 'paused' = 'composing',
): Promise<void> {
  if (typeof sock.sendPresenceUpdate !== 'function') return
  await sock.sendPresenceUpdate(presence, jid).catch(() => undefined)
}

// ── Vault — encrypted session backup (exclusive) ─────────────

import { randomBytes, createCipheriv, createDecipheriv, createHash } from 'node:crypto'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

function vaultKey(password: string, salt: Buffer): Buffer {
  return createHash('sha256').update(salt).update(password).digest()
}

export interface VaultBackupResult {
  file: string
  files: number
  bytes: number
}

/**
 * Encrypt every file in an auth dir into a single `.wavault` bundle.
 * Exclusive to waplus — Baileys has no encrypted backup story.
 */
export async function backupAuthEncrypted(
  authDir: string,
  outFile: string,
  password: string,
): Promise<VaultBackupResult> {
  if (!password || password.length < 8) throw new TypeError('[waplus] vault password must be ≥ 8 chars')
  const names = await readdir(authDir).catch(() => [] as string[])
  const entries: Array<{ name: string; data: string }> = []
  for (const name of names) {
    try {
      const buf = await readFile(join(authDir, name))
      entries.push({ name, data: buf.toString('base64') })
    } catch {
      /* skip unreadable */
    }
  }
  const plain = JSON.stringify({ v: 1, at: new Date().toISOString(), entries })
  const salt = randomBytes(16)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', vaultKey(password, salt), iv)
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  const bundle = JSON.stringify({
    v: 1,
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    tag: tag.toString('base64'),
    data: enc.toString('base64'),
  })
  await writeFile(outFile, bundle, 'utf8')
  return { file: outFile, files: entries.length, bytes: Buffer.byteLength(bundle) }
}

/** Restore a `.wavault` bundle into an auth dir. */
export async function restoreAuthEncrypted(vaultFile: string, authDir: string, password: string): Promise<number> {
  const { mkdir } = await import('node:fs/promises')
  const raw = await readFile(vaultFile, 'utf8')
  const bundle = JSON.parse(raw)
  const salt = Buffer.from(bundle.salt, 'base64')
  const iv = Buffer.from(bundle.iv, 'base64')
  const tag = Buffer.from(bundle.tag, 'base64')
  const data = Buffer.from(bundle.data, 'base64')
  const decipher = createDecipheriv('aes-256-gcm', vaultKey(password, salt), iv)
  decipher.setAuthTag(tag)
  const plain = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8')
  const parsed = JSON.parse(plain)
  await mkdir(authDir, { recursive: true })
  let n = 0
  for (const e of parsed.entries ?? []) {
    await writeFile(join(authDir, e.name), Buffer.from(e.data, 'base64'))
    n++
  }
  return n
}

// ── Webhooks — forward bot events to HTTP (exclusive) ────────

export interface WebhookOptions {
  url: string
  /** Bearer token or custom header value. */
  secret?: string
  /** Extra headers. */
  headers?: Record<string, string>
  timeoutMs?: number
  /** Events to forward. Default: messages + connection + calls. */
  events?: Array<'messages' | 'connection' | 'calls' | 'groups'>
  /** Redact message text when true (metadata only). Default false. */
  redactText?: boolean
}

async function postJson(url: string, payload: unknown, opts: WebhookOptions): Promise<void> {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 8000)
  try {
    await fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(opts.secret ? { authorization: `Bearer ${opts.secret}` } : {}),
        ...(opts.headers ?? {}),
      },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    }).catch(() => undefined)
  } finally {
    clearTimeout(t)
  }
}

/** Forward selected socket events to an HTTP webhook. Returns unsubscribe. */
export function attachWebhook(sock: AnySock, opts: WebhookOptions): () => void {
  const cleanups: Array<() => void> = []
  const on = (event: string, handler: (...a: any[]) => void) => {
    sock?.ev?.on(event, handler)
    cleanups.push(() => {
      try {
        sock?.ev?.off(event, handler)
      } catch {
        /* noop */
      }
    })
  }
  const wants = (e: string) => !opts.events || opts.events.includes(e as any)
  if (wants('messages')) {
    on('messages.upsert', (update: any) =>
      void postJson(opts.url, {
        type: 'messages',
        at: new Date().toISOString(),
        count: update?.messages?.length ?? 0,
        messages: (update?.messages ?? []).map((m: any) => ({
          chat: m?.key?.remoteJid,
          fromMe: !!m?.key?.fromMe,
          id: m?.key?.id,
          text: opts.redactText ? '[redacted]' : undefined,
        })),
      }, opts),
    )
  }
  if (wants('connection')) {
    on('connection.update', (update: any) =>
      void postJson(opts.url, { type: 'connection', at: new Date().toISOString(), connection: update?.connection }, opts),
    )
  }
  if (wants('calls')) {
    on('call', (events: any) =>
      void postJson(opts.url, { type: 'calls', at: new Date().toISOString(), count: events?.length ?? 0 }, opts),
    )
  }
  if (wants('groups')) {
    on('group-participants.update', (update: any) =>
      void postJson(opts.url, { type: 'groups', at: new Date().toISOString(), update }, opts),
    )
  }
  return () => {
    for (const fn of cleanups) fn()
  }
}

// ── Health — reconnect manager + uptime (premium) ────────────

export interface HealthOptions {
  /** Max reconnect attempts. Default Infinity. */
  maxAttempts?: number
  /** Base delay ms for exponential backoff. Default 2000. */
  baseDelayMs?: number
  /** Cap for backoff. Default 60000. */
  maxDelayMs?: number
  /** Called on each state change. */
  onState?: (state: { connection?: string; attempt: number; uptimeMs: number }) => void
}

export interface HealthMonitor {
  attempts: number
  startedAt: number
  uptimeMs(): number
  shouldReconnectAfter(code?: number): boolean
  nextDelayMs(): number
  stop(): void
}

/**
 * Track connection health with exponential-backoff guidance.
 * Baileys only emits raw updates — this turns them into ops policy.
 */
export function createHealthMonitor(sock: AnySock, opts: HealthOptions = {}): HealthMonitor {
  const startedAt = Date.now()
  let attempt = 0
  const handler = (update: any) => {
    if (update?.connection === 'close') attempt++
    if (update?.connection === 'open') attempt = 0
    opts.onState?.({ connection: update?.connection, attempt, uptimeMs: Date.now() - startedAt })
  }
  sock?.ev?.on('connection.update', handler)
  return {
    get attempts() {
      return attempt
    },
    startedAt,
    uptimeMs: () => Date.now() - startedAt,
    shouldReconnectAfter: (_code?: number) => {
      const max = opts.maxAttempts ?? Number.POSITIVE_INFINITY
      return attempt < max
    },
    nextDelayMs: () => {
      const base = opts.baseDelayMs ?? 2000
      const cap = opts.maxDelayMs ?? 60000
      return Math.min(cap, base * 2 ** Math.min(attempt, 8))
    },
    stop: () => {
      try {
        sock?.ev?.off('connection.update', handler)
      } catch {
        /* noop */
      }
    },
  }
}

// ── Smart layer — AI bridge + translate + QR (exclusive) ─────

export interface AIBridgeOptions {
  /** Your model/backend call. Receives user text, returns reply text. */
  generate: (prompt: string, ctx: { chatJid: string; sender: string }) => Promise<string>
  /** Trigger prefix, e.g. ".ai". Default: respond to all DMs only. */
  prefix?: string
  /** Reply in groups when true. Default false (DMs only, anti-spam). */
  allowGroups?: boolean
  /** Max prompt chars. Default 2000. */
  maxPromptChars?: number
  /** Fallback when generation fails. */
  fallback?: string
}

/**
 * Exclusive waplus AI bridge — Baileys has no assistant story.
 * Bring ANY backend (OpenAI/Gemini/local); waplus handles routing.
 */
export function attachAIBridge(sock: AnySock, opts: AIBridgeOptions): () => void {
  const handler = async ({ messages }: any) => {
    for (const m of messages ?? []) {
      try {
        if (!m?.message || m.key?.fromMe) continue
        const chatJid: string = m.key?.remoteJid ?? ''
        const isGroup = chatJid.endsWith('@g.us')
        if (isGroup && !opts.allowGroups) continue
        const raw: string =
          m.message?.conversation ?? m.message?.extendedTextMessage?.text ?? m.message?.imageMessage?.caption ?? ''
        const text = raw.trim()
        if (!text) continue
        let prompt: string | null = null
        if (opts.prefix) {
          if (!text.toLowerCase().startsWith(opts.prefix.toLowerCase())) continue
          prompt = text.slice(opts.prefix.length).trim()
        } else if (!isGroup) {
          prompt = text
        } else {
          continue
        }
        if (!prompt) continue
        prompt = prompt.slice(0, opts.maxPromptChars ?? 2000)
        try {
          await sock.sendPresenceUpdate?.('composing', chatJid).catch(() => undefined)
          const sender = m.key?.participant || chatJid
          const out = await opts.generate(prompt, { chatJid, sender })
          if (out?.trim()) await sock.sendMessage(chatJid, { text: out.trim() }, { quoted: m })
        } catch {
          if (opts.fallback) await sock.sendMessage(chatJid, { text: opts.fallback }, { quoted: m }).catch(() => undefined)
        }
      } catch {
        /* noop */
      }
    }
  }
  sock?.ev?.on('messages.upsert', handler)
  return () => {
    try {
      sock?.ev?.off('messages.upsert', handler)
    } catch {
      /* noop */
    }
  }
}

export interface TranslateOptions {
  /** Backend translator: text + target lang → translated text. */
  translate: (text: string, targetLang: string) => Promise<string>
  /** Command prefix. Default '!tr'. Usage: `!tr es hello world`. */
  prefix?: string
}

/** Exclusive `!tr <lang> <text>` translator command (bring your API). */
export function attachTranslator(sock: AnySock, opts: TranslateOptions): () => void {
  const prefix = (opts.prefix ?? '!tr').toLowerCase()
  const handler = async ({ messages }: any) => {
    for (const m of messages ?? []) {
      try {
        const raw: string = m?.message?.conversation ?? m?.message?.extendedTextMessage?.text ?? ''
        if (!raw?.toLowerCase().startsWith(prefix)) continue
        const rest = raw.slice(prefix.length).trim().split(/\s+/)
        const lang = rest.shift()
        const text = rest.join(' ')
        if (!lang || !text) {
          await sock.sendMessage(m.key.remoteJid, { text: `Usage: ${prefix} <lang> <text>` }, { quoted: m })
          continue
        }
        const out = await opts.translate(text, lang).catch(() => null)
        await sock.sendMessage(m.key.remoteJid, { text: out ?? '⚠️ Translation failed.' }, { quoted: m })
      } catch {
        /* noop */
      }
    }
  }
  sock?.ev?.on('messages.upsert', handler)
  return () => {
    try {
      sock?.ev?.off('messages.upsert', handler)
    } catch {
      /* noop */
    }
  }
}

/** Format a pairing code like `ABCD-1234` (tolerant of raw input). */
export function prettyPairingCode(code: string): string {
  const clean = String(code ?? '').replace(/[^A-Za-z0-9]/g, '').toUpperCase()
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean
}

/** Render a terminal-friendly login hint (works for QR + pairing flows). */
export function loginHint(mode: 'qr' | 'pairing', extra?: string): string {
  return mode === 'qr'
    ? `📱 WhatsApp → Linked devices → Link a device → scan QR.${extra ? ` ${extra}` : ''}`
    : `📱 WhatsApp → Linked devices → Link with phone number → enter code.${extra ? ` ${extra}` : ''}`
}
