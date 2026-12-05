/**
 * waplus — Premium toolkit (0.3.0)
 * ─────────────────────────────────────────────────────────────
 * Everything Baileys leaves to you, in one typed layer:
 * anti-delete, anti-view-once guard, anti-link / anti-spam, welcome &
 * goodbye, auto-read + auto-react, ephemeral helpers, scheduler,
 * paced bulk sender, lightweight chatbot router, and poll tallying.
 *
 * All functions accept `AnySock` (structural `any`) so they work with
 * @whiskeysockets/baileys, @musteqeem/baileys, plogme and xadon forks.
 */

import { getText } from '../message/index.js'

// ── socket type (fork-agnostic) ──────────────────────────────
export type AnySock = any

// ── 1. Anti-delete ───────────────────────────────────────────

export interface AntiDeleteOptions {
  /** Where to resend the deleted message. Defaults to the same chat. */
  forwardTo?: string
  /** Prefix shown above the recovered text. */
  header?: string
  /** When false, media captions are still recovered as text. Default true. */
  includeText?: boolean
}

/** Build a human-readable recovery notice for a deleted message. */
export function buildAntiDeleteNotice(
  sender: string,
  deletedText: string,
  opts: AntiDeleteOptions = {},
): string {
  const header = opts.header ?? '🗑️ *Anti-delete* — message was deleted'
  const body = deletedText?.trim() ? `\n> ${deletedText.trim().slice(0, 1500)}` : '\n> (no text recovered)'
  return `${header}\n👤 @${sender.replace(/@.*$/, '')}${body}`
}

/**
 * Watch protocolMessage REVOKE events and resend recovered text.
 * Returns an unsubscribe function. Pair with MessageStore for lookups.
 */
export function watchAntiDelete(
  sock: AnySock,
  opts: AntiDeleteOptions & {
    lookup: (chatJid: string, messageId: string) => string | undefined | null
    onRecovered?: (info: { chatJid: string; sender: string; text: string }) => void
  },
): () => void {
  const handler = async (msg: any) => {
    try {
      const proto = msg?.message?.protocolMessage
      if (!proto || proto.type !== 0) return // 0 = REVOKE
      const key = proto.key
      if (!key?.id || !key?.remoteJid) return
      const text = opts.lookup(key.remoteJid, key.id)
      if (!text) return
      const sender = key.participant || key.remoteJid
      const notice = buildAntiDeleteNotice(sender, text, opts)
      const target = opts.forwardTo ?? key.remoteJid
      const mentions = [sender]
      await sock.sendMessage(target, { text: notice, mentions })
      opts.onRecovered?.({ chatJid: key.remoteJid, sender, text })
    } catch {
      /* never break the event loop */
    }
  }
  sock?.ev?.on('messages.upsert', async ({ messages }: any) => {
    for (const m of messages ?? []) await handler(m)
  })
  return () => {
    try {
      sock?.ev?.off('messages.upsert', handler)
    } catch {
      /* noop */
    }
  }
}

// ── 2. Anti view-once guard ──────────────────────────────────

export interface ViewOnceReport {
  isViewOnce: boolean
  type?: string
  hasMedia: boolean
}

/** Detect view-once wrappers (image/video/audio) without downloading. */
export function inspectViewOnce(msg: any): ViewOnceReport {
  const m = msg?.message ?? {}
  const inner: any =
    m.viewOnceMessage?.message ?? m.viewOnceMessageV2?.message ?? m.viewOnceMessageV2Extension?.message ?? null
  if (!inner) return { isViewOnce: false, hasMedia: false }
  const type = Object.keys(inner)[0]
  return { isViewOnce: true, type, hasMedia: type !== 'conversation' && type !== 'extendedTextMessage' }
}

/** One-line notice bots can send when someone posts a view-once message. */
export function viewOnceNotice(sender: string): string {
  return `👁️ @${String(sender).replace(/@.*$/, '')} sent a view-once message (saved from auto-expire by policy).`
}

// ── 3. Anti-link / anti-spam ─────────────────────────────────

export interface AntiLinkOptions {
  /** Extra domains to always allow. */
  allowlist?: (string | RegExp)[]
  /** Action: 'warn' | 'delete' | 'kick'. Default 'warn'. */
  action?: 'warn' | 'delete' | 'kick'
  /** Skip admins when true (recommended). Default true. */
  skipAdmins?: boolean
  /** Custom warning text. `{sender}` and `{link}` are interpolated. */
  warnText?: string
}

const URL_RE = /(https?:\/\/[^\s]+|(?:www\.)[^\s]+\.[a-z]{2,}[^\s]*|chat\.whatsapp\.com\/[A-Za-z0-9]+)/gi

/** Extract suspicious links from free text. */
export function extractSuspiciousLinks(text: string): string[] {
  if (!text) return []
  return Array.from(new Set(text.match(URL_RE) ?? []))
}

/** True when text contains a non-allowlisted link. */
export function isForbiddenLink(text: string, opts: AntiLinkOptions = {}): boolean {
  const links = extractSuspiciousLinks(text)
  if (!links.length) return false
  const allow = opts.allowlist ?? []
  const allowed = (link: string) => allow.some((a) => (typeof a === 'string' ? link.includes(a) : a.test(link)))
  return links.some((l) => !allowed(l))
}

/** Build the warning text for an anti-link hit. */
export function antiLinkWarning(sender: string, link: string, opts: AntiLinkOptions = {}): string {
  return (opts.warnText ?? '⚠️ @​{sender} links are not allowed here: {link}')
    .replaceAll('{sender}', sender.replace(/@.*$/, ''))
    .replaceAll('{link}', link)
}

// ── 4. Welcome / goodbye ─────────────────────────────────────

export interface GroupGreetingOptions {
  /** Welcome template. Supports {user} {group} {count} {desc}. */
  welcome?: string
  /** Goodbye template. Supports {user} {group} {count}. */
  goodbye?: string
  /** Extra mentions appended automatically. */
  mentions?: string[]
}

export function renderGreeting(
  template: string,
  vars: { user?: string; group?: string; count?: number; desc?: string },
): string {
  return template
    .replaceAll('{user}', vars.user ?? '')
    .replaceAll('{group}', vars.group ?? '')
    .replaceAll('{count}', String(vars.count ?? ''))
    .replaceAll('{desc}', vars.desc ?? '')
}

const DEFAULT_WELCOME = '👋 Welcome @{user} to *{group}* — you are member #{count}! 🎉'
const DEFAULT_GOODBYE = '👋 @{user} left *{group}*. We will miss you!'

/**
 * Attach welcome/goodbye automation. Returns unsubscribe.
 * Works with every fork's `group-participants.update` event.
 */
export function watchGroupGreetings(
  sock: AnySock,
  opts: GroupGreetingOptions & { fetchGroupMeta?: (jid: string) => Promise<{ subject?: string; desc?: string; size?: number }> } = {},
): () => void {
  const handler = async (update: any) => {
    try {
      const { id, participants, action } = update ?? {}
      if (!id || !Array.isArray(participants) || !participants.length) return
      if (action !== 'add' && action !== 'remove') return
      const template = action === 'add' ? (opts.welcome ?? DEFAULT_WELCOME) : (opts.goodbye ?? DEFAULT_GOODBYE)
      const meta = opts.fetchGroupMeta ? await opts.fetchGroupMeta(id).catch(() => undefined) : undefined
      for (const p of participants) {
        const text = renderGreeting(template, {
          user: String(p).replace(/@.*$/, ''),
          group: meta?.subject ?? id,
          count: meta?.size,
          desc: meta?.desc ?? '',
        })
        await sock.sendMessage(id, { text, mentions: [p, ...(opts.mentions ?? [])] })
      }
    } catch {
      /* noop */
    }
  }
  sock?.ev?.on('group-participants.update', handler)
  return () => {
    try {
      sock?.ev?.off('group-participants.update', handler)
    } catch {
      /* noop */
    }
  }
}

// ── 5. Auto-read + auto-react ────────────────────────────────

export interface AutoReadOptions {
  /** Only auto-read these chats (JIDs). Default: all. */
  allowChats?: string[]
  /** Skip status broadcast. Default true. */
  skipStatus?: boolean
}

/** Attach blue-tick auto-read. Returns unsubscribe. */
export function watchAutoRead(sock: AnySock, opts: AutoReadOptions = {}): () => void {
  const handler = async ({ messages }: any) => {
    for (const m of messages ?? []) {
      try {
        const jid = m?.key?.remoteJid
        if (!jid) continue
        if ((opts.skipStatus ?? true) && jid === 'status@broadcast') continue
        if (opts.allowChats && !opts.allowChats.includes(jid)) continue
        await sock.readMessages?.([m.key]).catch(() => undefined)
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

/** React to every incoming message with an emoji (fun / premium touch). */
export function watchAutoReact(sock: AnySock, emoji = '🔥', filter?: (msg: any) => boolean): () => void {
  const handler = async ({ messages }: any) => {
    for (const m of messages ?? []) {
      try {
        if (m?.key?.fromMe) continue
        if (filter && !filter(m)) continue
        await sock.sendMessage(m.key.remoteJid, { react: { text: emoji, key: m.key } })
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

// ── 6. Ephemeral / disappearing helpers ─────────────────────

export type EphemeralDuration = '24h' | '7d' | '90d' | 'off'

const EPHEMERAL_SECONDS: Record<EphemeralDuration, number> = {
  '24h': 86400,
  '7d': 604800,
  '90d': 7776000,
  off: 0,
}

/** Enable/disable disappearing messages for a chat (fork-tolerant). */
export async function setDisappearingMessages(
  sock: AnySock,
  chatJid: string,
  duration: EphemeralDuration,
): Promise<void> {
  const seconds = EPHEMERAL_SECONDS[duration]
  if (typeof sock?.sendMessage !== 'function') throw new TypeError('[waplus] socket cannot send messages')
  // Baileys forks expose disappearing config via sendMessage with ephemeralExpiration.
  await sock.sendMessage(chatJid, { disappearingMessagesInChat: seconds } as any)
}

/** Wrap content so the message itself is ephemeral (per-message). */
export function asEphemeral<T extends object>(content: T, seconds = 86400): { ephemeralMessage: { message: T; ephemeralExpiration: number } } {
  return { ephemeralMessage: { message: content, ephemeralExpiration: seconds } }
}

// ── 7. Scheduler ─────────────────────────────────────────────

export interface ScheduledJob {
  id: string
  at: number
  chatJid: string
  text: string
  mentions?: string[]
  timer: NodeJS.Timeout
  run: () => Promise<void>
  cancel: () => void
}

/** In-process message scheduler with cancel support. */
export function createScheduler(sock: AnySock) {
  const jobs = new Map<string, ScheduledJob>()
  let seq = 0
  return {
    jobs,
    /** Send `text` to `chatJid` after `delayMs`. Returns job id. */
    schedule(chatJid: string, text: string, delayMs: number, extra?: { mentions?: string[] }): string {
      const id = `job-${Date.now().toString(36)}-${seq++}`
      const run = async () => {
        try {
          await sock.sendMessage(chatJid, { text, mentions: extra?.mentions })
        } finally {
          jobs.delete(id)
        }
      }
      const timer = setTimeout(() => void run(), Math.max(0, delayMs))
      const job: ScheduledJob = {
        id,
        at: Date.now() + delayMs,
        chatJid,
        text,
        mentions: extra?.mentions,
        timer,
        run,
        cancel: () => {
          clearTimeout(timer)
          jobs.delete(id)
        },
      }
      jobs.set(id, job)
      return id
    },
    /** Schedule a daily reminder at a given hour/minute (local time). */
    scheduleDaily(chatJid: string, text: string, hour: number, minute = 0, extra?: { mentions?: string[] }): string {
      const now = new Date()
      const next = new Date(now)
      next.setHours(hour, minute, 0, 0)
      if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1)
      return this.schedule(chatJid, text, next.getTime() - Date.now(), extra)
    },
    cancel(id: string): boolean {
      const job = jobs.get(id)
      if (!job) return false
      job.cancel()
      return true
    },
    cancelAll(): number {
      const n = jobs.size
      for (const job of jobs.values()) clearTimeout(job.timer)
      jobs.clear()
      return n
    },
    pending(): Array<Pick<ScheduledJob, 'id' | 'at' | 'chatJid' | 'text'>> {
      return [...jobs.values()].map((j) => ({ id: j.id, at: j.at, chatJid: j.chatJid, text: j.text }))
    },
  }
}

export type Scheduler = ReturnType<typeof createScheduler>

// ── 8. Paced bulk sender (premium broadcast done right) ──────

export interface BulkSendOptions {
  /** Delay between sends. Default 1200ms. */
  delayMs?: number
  /** Jitter added to each delay. Default 400ms. */
  jitterMs?: number
  /** Called after each send. */
  onProgress?: (info: { index: number; total: number; jid: string; ok: boolean; error?: unknown }) => void
  /** AbortSignal to cancel mid-run. */
  signal?: AbortSignal
  /** Optional per-recipient text builder. */
  buildText?: (jid: string, index: number) => string
}

export interface BulkSendResult {
  total: number
  sent: number
  failed: number
  failures: Array<{ jid: string; error: unknown }>
}

/** Broadcast with human pacing, jitter, progress and cancellation. */
export async function bulkSend(
  sock: AnySock,
  jids: string[],
  text: string,
  opts: BulkSendOptions = {},
): Promise<BulkSendResult> {
  const delayMs = opts.delayMs ?? 1200
  const jitterMs = opts.jitterMs ?? 400
  const result: BulkSendResult = { total: jids.length, sent: 0, failed: 0, failures: [] }
  for (let i = 0; i < jids.length; i++) {
    if (opts.signal?.aborted) break
    const jid = jids[i]
    const body = opts.buildText ? opts.buildText(jid, i) : text
    try {
      await sock.sendMessage(jid, { text: body })
      result.sent++
      opts.onProgress?.({ index: i, total: jids.length, jid, ok: true })
    } catch (error) {
      result.failed++
      result.failures.push({ jid, error })
      opts.onProgress?.({ index: i, total: jids.length, jid, ok: false, error })
    }
    if (i < jids.length - 1) {
      const wait = delayMs + Math.floor(Math.random() * Math.max(0, jitterMs))
      await new Promise<void>((resolve, reject) => {
        const t = setTimeout(resolve, wait)
        opts.signal?.addEventListener('abort', () => {
          clearTimeout(t)
          reject(new Error('aborted'))
        }, { once: true })
      }).catch(() => undefined)
      if (opts.signal?.aborted) break
    }
  }
  return result
}

// ── 9. Mini chatbot (keyword + regex auto-reply) ─────────────

export interface ChatBotRule {
  /** Match on lowercased text (string contains, RegExp test, or 'any'). */
  match: string | RegExp | 'any'
  /** Reply text or builder. */
  reply: string | ((msg: any, text: string) => string | Promise<string>)
  /** Probability 0–1 (for playful bots). Default 1. */
  chance?: number
  /** Only respond in these chats. */
  onlyChats?: string[]
  /** Ignore group chats when true. */
  skipGroups?: boolean
}

/** Create a tiny zero-dependency auto-reply engine (exclusive to waplus). */
export function createChatBot(sock: AnySock, rules: ChatBotRule[] = []) {
  const list = [...rules]
  const handler = async ({ messages }: any) => {
    for (const m of messages ?? []) {
      try {
        if (!m?.message || m.key?.fromMe) continue
        const text = getText(m)
        const chatJid = m.key?.remoteJid
        for (const rule of list) {
          if (rule.onlyChats && !rule.onlyChats.includes(chatJid)) continue
          if (rule.skipGroups && String(chatJid).endsWith('@g.us')) continue
          const hit =
            rule.match === 'any'
              ? true
              : typeof rule.match === 'string'
                ? text.toLowerCase().includes(rule.match.toLowerCase())
                : rule.match.test(text)
          if (!hit) continue
          if (rule.chance !== undefined && Math.random() > rule.chance) continue
          const out = typeof rule.reply === 'function' ? await rule.reply(m, text) : rule.reply
          if (out) await sock.sendMessage(chatJid, { text: out }, { quoted: m })
          break
        }
      } catch {
        /* noop */
      }
    }
  }
  sock?.ev?.on('messages.upsert', handler)
  return {
    add(rule: ChatBotRule): void {
      list.push(rule)
    },
    remove(index: number): void {
      list.splice(index, 1)
    },
    rules(): ChatBotRule[] {
      return [...list]
    },
    stop(): void {
      try {
        sock?.ev?.off('messages.upsert', handler)
      } catch {
        /* noop */
      }
    },
  }
}

// ── 10. Poll tallying ────────────────────────────────────────

export interface PollTally {
  pollId: string
  question: string
  options: Array<{ name: string; votes: number; voters: string[] }>
  totalVotes: number
}

/** Aggregate poll-update messages into a tally (exclusive helper). */
export function tallyPollUpdates(pollCreation: any, updates: any[]): PollTally {
  const question: string = pollCreation?.pollCreationMessageV3?.name ?? pollCreation?.pollCreationMessage?.name ?? 'Poll'
  const names: string[] =
    pollCreation?.pollCreationMessageV3?.options?.map((o: any) => o.optionName) ??
    pollCreation?.pollCreationMessage?.options?.map((o: any) => o.optionName) ??
    []
  const votes = new Map<string, Set<string>>()
  for (const name of names) votes.set(name, new Set())
  for (const u of updates) {
    const voter = u?.key?.participant || u?.key?.remoteJid || 'unknown'
    const selected: string[] = u?.message?.pollUpdateMessage?.vote?.selectedOptions ?? []
    for (const s of selected) {
      if (!votes.has(s)) votes.set(s, new Set())
      votes.get(s)!.add(voter)
    }
  }
  const options = [...votes.entries()].map(([name, set]) => ({ name, votes: set.size, voters: [...set] }))
  options.sort((a, b) => b.votes - a.votes)
  return { pollId: pollCreation?.key?.id ?? 'poll', question, options, totalVotes: options.reduce((n, o) => n + o.votes, 0) }
}

/** Pretty-print a poll tally for WhatsApp. */
export function formatPollTally(tally: PollTally): string {
  const lines = tally.options.map((o, i) => `${i + 1}. ${o.name} — *${o.votes}* vote${o.votes === 1 ? '' : 's'}`)
  return `📊 *${tally.question}*\n${lines.join('\n')}\n\nTotal: ${tally.totalVotes}`
}
