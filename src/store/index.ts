/**
 * waplus — Lightweight in-memory message store 0.2.0
 * Reply context, anti-delete patterns, recent history,
 * keyword search, per-chat queries, TTL + LRU eviction.
 */

import type { WAMessage } from '@whiskeysockets/baileys'
import { getText } from '../message/index.js'

export interface StoreOptions {
  maxSize?: number
  ttlMs?: number
}

interface Entry {
  message: WAMessage
  storedAt: number
}

function messageKeyId(message: WAMessage): string {
  const k = message.key
  return `${k.remoteJid}|${k.id}|${k.participant || ''}|${k.fromMe ? 1 : 0}`
}

export class MessageStore {
  private readonly map = new Map<string, Entry>()
  private readonly maxSize: number
  private readonly ttlMs: number

  constructor(options: StoreOptions = {}) {
    this.maxSize = options.maxSize ?? 1000
    this.ttlMs = options.ttlMs ?? 30 * 60 * 1000
  }

  set(message: WAMessage): void {
    if (!message.key?.id) return
    this.cleanup()
    this.map.set(messageKeyId(message), { message, storedAt: Date.now() })
    if (this.map.size > this.maxSize) {
      const firstKey = this.map.keys().next().value
      if (firstKey) this.map.delete(firstKey)
    }
  }

  get(message: WAMessage): WAMessage | undefined {
    return this.map.get(messageKeyId(message))?.message
  }

  getById(remoteJid: string, id: string): WAMessage | undefined {
    for (const entry of this.map.values()) {
      if (entry.message.key.remoteJid === remoteJid && entry.message.key.id === id) return entry.message
    }
    return undefined
  }

  has(message: WAMessage): boolean {
    return this.map.has(messageKeyId(message))
  }

  delete(message: WAMessage): boolean {
    return this.map.delete(messageKeyId(message))
  }

  get size(): number {
    return this.map.size
  }

  clear(): void {
    this.map.clear()
  }

  // ── 0.2.0 ────────────────────────────────────

  /** Most recent N messages (newest last). */
  recent(limit = 20): WAMessage[] {
    return [...this.map.values()].sort((a, b) => a.storedAt - b.storedAt).slice(-limit).map((e) => e.message)
  }

  /** All messages in one chat (bounded, newest last). */
  byChat(remoteJid: string, limit = 50): WAMessage[] {
    const out: WAMessage[] = []
    for (const e of this.map.values()) {
      if (e.message.key.remoteJid === remoteJid) out.push(e.message)
    }
    return out.sort((a, b) => Number((a as any).messageTimestamp || 0) - Number((b as any).messageTimestamp || 0)).slice(-limit)
  }

  /** Case-insensitive text search across cached messages. */
  search(query: string, limit = 20): WAMessage[] {
    const q = query.toLowerCase()
    const out: WAMessage[] = []
    for (const e of this.map.values()) {
      if (getText(e.message).toLowerCase().includes(q)) {
        out.push(e.message)
        if (out.length >= limit) break
      }
    }
    return out
  }

  /** Anti-delete lookup: was this deleted message cached? */
  resolveDeleted(remoteJid: string, id: string): WAMessage | undefined {
    return this.getById(remoteJid, id)
  }

  private cleanup(): void {
    const now = Date.now()
    for (const [key, entry] of this.map) {
      if (now - entry.storedAt > this.ttlMs) this.map.delete(key)
    }
  }
}
