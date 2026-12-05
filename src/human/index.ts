/**
 * waplus — Human-like behavior 0.2.0
 * Typing/recording presence, delays, jitter, rate limiting,
 * plus online/offline presence and "read then type" flows.
 */

import type { WASocket } from '@whiskeysockets/baileys'

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export async function humanDelay(minMs = 800, maxMs = 2500): Promise<void> {
  await sleep(randomInt(minMs, maxMs))
}

export async function simulateTyping(sock: WASocket, jid: string, durationMs?: number): Promise<void> {
  await sock.presenceSubscribe(jid)
  await sock.sendPresenceUpdate('composing', jid)
  await sleep(durationMs ?? randomInt(1200, 2800))
  await sock.sendPresenceUpdate('paused', jid)
}

export async function simulateRecording(sock: WASocket, jid: string, durationMs?: number): Promise<void> {
  await sock.presenceSubscribe(jid)
  await sock.sendPresenceUpdate('recording', jid)
  await sleep(durationMs ?? randomInt(2000, 5000))
  await sock.sendPresenceUpdate('paused', jid)
}

export async function humanRead(sock: WASocket, keys: Parameters<WASocket['readMessages']>[0], delayMs = 600): Promise<void> {
  await sleep(delayMs)
  await sock.readMessages(keys)
}

export function createRateLimiter(minIntervalMs = 1500) {
  let lastSent = 0
  let queue: Promise<void> = Promise.resolve()
  return async function limit<T>(fn: () => Promise<T>): Promise<T> {
    queue = queue.then(async () => {
      const now = Date.now()
      const elapsed = now - lastSent
      if (elapsed < minIntervalMs) await sleep(minIntervalMs - elapsed)
      lastSent = Date.now()
    })
    await queue
    return fn()
  }
}

export function jitter(baseMs: number, variance = 0.3): number {
  const amount = baseMs * variance
  return Math.round(baseMs + (Math.random() * amount * 2 - amount))
}

// ── 0.2.0 ──────────────────────────────────────

/** Appear online in a chat. */
export async function goOnline(sock: WASocket, jid: string): Promise<void> {
  await sock.presenceSubscribe(jid).catch(() => undefined)
  await sock.sendPresenceUpdate('available', jid)
}

/** Appear offline / paused in a chat. */
export async function goOffline(sock: WASocket, jid: string): Promise<void> {
  await sock.sendPresenceUpdate('unavailable', jid).catch(() => undefined)
}

/** Typing duration scaled to reply length (~40wpm + jitter). */
export function typingDurationFor(text: string, opts: { min?: number; max?: number; wpm?: number } = {}): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length || 1
  const wpm = opts.wpm ?? 45
  const ms = Math.round((words / wpm) * 60_000 * 0.35)
  const min = opts.min ?? 900
  const max = opts.max ?? 6000
  return Math.min(max, Math.max(min, jitter(ms, 0.25)))
}

/** Read → typing (scaled to reply) → ready to send. The full human illusion. */
export async function humanReply(sock: WASocket, jid: string, replyText: string): Promise<void> {
  await sock.presenceSubscribe(jid).catch(() => undefined)
  await sleep(randomInt(400, 1100))
  await simulateTyping(sock, jid, typingDurationFor(replyText))
}
