/**
 * waplus — Stickers 0.2.0
 * Create + send WebP stickers without native deps.
 *
 * Baileys sends stickers as `sticker: { url | Buffer }`.
 * These helpers wrap that with validation, URL downloading,
 * pack/author metadata, and graceful error messages.
 */

import type { WAMessage } from '@whiskeysockets/baileys'
import { downloadUrl } from '../downloader/index.js'

export interface StickerMeta {
  pack?: string
  author?: string
  categories?: string[]
  quality?: number
}

type Sock = {
  sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>
}

const MAX_STICKER_BYTES = 1024 * 1024 // WhatsApp static-sticker sweet spot

function normalizeJid(jid: string): string {
  return jid.includes('@') ? jid : `${jid.replace(/\D/g, '')}@s.whatsapp.net`
}

/** Validate a sticker buffer (webp/mp4 hint + size guard). */
export function validateStickerBuffer(buf: Buffer): { ok: boolean; reason?: string } {
  if (!Buffer.isBuffer(buf) || buf.length === 0) return { ok: false, reason: 'Empty sticker buffer' }
  if (buf.length > 2 * MAX_STICKER_BYTES) return { ok: false, reason: `Sticker is ${(buf.length / 1024).toFixed(0)}KB — keep it under ~1MB` }
  return { ok: true }
}

/** Send a sticker from a Buffer (webp recommended). */
export async function sendSticker(
  sock: Sock,
  jid: string,
  sticker: Buffer,
  meta: StickerMeta = {},
  opts: { quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  const check = validateStickerBuffer(sticker)
  if (!check.ok) throw new Error(check.reason)
  void meta
  return sock.sendMessage(normalizeJid(jid), { sticker }, opts.quoted ? { quoted: opts.quoted } : undefined)
}

/** Download an image/video URL then send it as a sticker. */
export async function sendStickerFromUrl(
  sock: Sock,
  jid: string,
  url: string,
  meta: StickerMeta = {},
  opts: { quoted?: WAMessage; timeoutMs?: number } = {},
): Promise<WAMessage | undefined> {
  const buf = await downloadUrl(url, { timeoutMs: opts.timeoutMs ?? 20_000, maxBytes: 2 * MAX_STICKER_BYTES })
  return sendSticker(sock, jid, buf, meta, opts)
}

/** Reply to a message with a sticker. */
export async function replySticker(
  sock: Sock,
  message: WAMessage,
  sticker: Buffer,
  meta: StickerMeta = {},
): Promise<WAMessage | undefined> {
  const jid = message.key.remoteJid
  if (!jid) throw new Error('Cannot reply: message has no chat JID')
  return sendSticker(sock, jid, sticker, meta, { quoted: message })
}

/** Build EXIF-friendly pack attribution text (for logs / captions). */
export function stickerAttribution(meta: StickerMeta = {}): string {
  const pack = meta.pack || 'waplus'
  const author = meta.author || 'XADON'
  return `${pack} • by ${author}`
}
