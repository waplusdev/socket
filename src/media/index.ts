/**
 * waplus — Media helpers 0.2.0
 * Download WhatsApp media + URL → media + type detection.
 */

import { downloadMediaMessage, downloadContentFromMessage } from '@whiskeysockets/baileys'
import type { WAMessage, WASocket, proto } from '@whiskeysockets/baileys'
import { writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { randomBytes } from 'node:crypto'
import { downloadUrl } from '../downloader/index.js'

export async function downloadMedia(message: WAMessage, sock?: WASocket): Promise<Buffer> {
  const buffer = await downloadMediaMessage(
    message,
    'buffer',
    {},
    {
      logger: undefined as any,
      reuploadRequest: sock
        ? (msg: WAMessage) => sock.updateMediaMessage(msg)
        : async () => {
            throw new Error('A socket is required to re-upload expired media')
          },
    },
  )
  return buffer as Buffer
}

export async function downloadToFile(
  message: WAMessage,
  options: { dir?: string; filename?: string; sock?: WASocket } = {},
): Promise<string> {
  const buffer = await downloadMedia(message, options.sock)
  const dir = options.dir || join(tmpdir(), 'waplus-media')
  await mkdir(dir, { recursive: true })
  const ext = getExtension(message)
  const name = options.filename || `media-${randomBytes(6).toString('hex')}`
  const filePath = join(dir, `${name}.${ext}`)
  await writeFile(buffer, filePath)
  return filePath
}

export function getExtension(message: WAMessage): string {
  const m = message.message
  if (!m) return 'bin'
  if (m.imageMessage) return m.imageMessage.mimetype?.includes('png') ? 'png' : 'jpg'
  if (m.stickerMessage) return 'webp'
  if (m.videoMessage) return 'mp4'
  if (m.audioMessage) return m.audioMessage.ptt ? 'ogg' : 'mp3'
  if (m.documentMessage) {
    const name = m.documentMessage.fileName || ''
    const parts = name.split('.')
    if (parts.length > 1) return parts.pop()!
    return 'bin'
  }
  return 'bin'
}

export function getMimetype(message: WAMessage): string | undefined {
  const m = message.message
  if (!m) return undefined
  return (
    m.imageMessage?.mimetype ||
    m.videoMessage?.mimetype ||
    m.audioMessage?.mimetype ||
    m.stickerMessage?.mimetype ||
    m.documentMessage?.mimetype ||
    undefined
  )
}

export async function downloadContent(
  mediaMessage: proto.Message.IImageMessage | proto.Message.IVideoMessage | proto.Message.IAudioMessage | proto.Message.IStickerMessage | proto.Message.IDocumentMessage,
  type: 'image' | 'video' | 'audio' | 'sticker' | 'document',
): Promise<Buffer> {
  const stream = await downloadContentFromMessage(mediaMessage as any, type)
  const chunks: Buffer[] = []
  for await (const chunk of stream) chunks.push(chunk)
  return Buffer.concat(chunks)
}

export function getCaption(message: WAMessage): string {
  const m = message.message
  if (!m) return ''
  return (m.imageMessage?.caption || m.videoMessage?.caption || m.documentMessage?.caption || '').trim()
}

// ── 0.2.0 ──────────────────────────────────────

/** Size in bytes of the media payload (0 when text-only). */
export function getMediaSize(message: WAMessage): number {
  const m = message.message as any
  if (!m) return 0
  return Number(m.imageMessage?.fileLength || m.videoMessage?.fileLength || m.audioMessage?.fileLength || m.documentMessage?.fileLength || m.stickerMessage?.fileLength || 0)
}

/** Download any http(s) URL into a Buffer capped at maxBytes (for stickers/media pipeline). */
export async function fetchMediaBuffer(url: string, opts: { timeoutMs?: number; maxBytes?: number } = {}): Promise<Buffer> {
  return downloadUrl(url, { timeoutMs: opts.timeoutMs ?? 20_000, maxBytes: opts.maxBytes ?? 15 * 1024 * 1024 })
}

/** True when the message holds any view-once media. */
export function isViewOnce(message: WAMessage): boolean {
  const m = message.message as any
  if (!m) return false
  return !!(m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension)
}
