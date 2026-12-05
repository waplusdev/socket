/**
 * waplus — Message helpers 0.2.0
 * Beautiful, chainable, low-friction message APIs on top of Baileys.
 *
 * 0.2.0 adds: quoted-message helpers, mention extraction,
 * message-type detection, rich senders (image/video/audio/
 * document/ptt), broadcast, read receipts, pin/star.
 */

import type { AnyMessageContent, WAMessage, WASocket, proto } from '@whiskeysockets/baileys'
import type { ReplyOptions, SendOptions } from '../types/index.js'
import { toUserJid, toMentions } from '../jid/index.js'
import { humanDelay, simulateTyping } from '../human/index.js'

type Sock = WASocket

// ── reading ────────────────────────────────────

/** Extract the clean text content from a Baileys message. */
export function getText(message: WAMessage | proto.IWebMessageInfo | null | undefined): string {
  if (!message?.message) return ''
  const m = message.message
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.documentMessage?.caption ||
    m.buttonsResponseMessage?.selectedDisplayText ||
    m.listResponseMessage?.title ||
    m.templateButtonReplyMessage?.selectedDisplayText ||
    m.reactionMessage?.text ||
    (m as any).pollUpdateMessage?.vote?.selectedOptions?.join?.(', ') ||
    ''
  ).trim()
}

/** Get the sender JID (handles both individual and group messages cleanly) */
export function getSender(message: WAMessage): string {
  return message.key.fromMe
    ? (message.key.participant || message.key.remoteJid || '')
    : (message.key.participant || message.key.remoteJid || '')
}

/** Get the chat JID (the conversation the message belongs to) */
export function getChatJid(message: WAMessage): string {
  return message.key.remoteJid || ''
}

/** Check if message is from a group */
export function isGroupMessage(message: WAMessage): boolean {
  return (message.key.remoteJid || '').endsWith('@g.us')
}

/** Best-effort message type: 'text' | 'image' | 'video' | ... */
export function getMessageType(message: WAMessage): string {
  const m = message.message
  if (!m) return 'unknown'
  if (m.conversation || m.extendedTextMessage) return 'text'
  if (m.imageMessage) return 'image'
  if (m.videoMessage) return 'video'
  if (m.audioMessage) return (m.audioMessage as any).ptt ? 'ptt' : 'audio'
  if (m.stickerMessage) return 'sticker'
  if (m.documentMessage) return 'document'
  if (m.contactMessage || m.contactsArrayMessage) return 'contact'
  if (m.locationMessage || m.liveLocationMessage) return 'location'
  if (m.pollCreationMessageV3 || (m as any).pollCreationMessage) return 'poll'
  if (m.reactionMessage) return 'reaction'
  if (m.protocolMessage) return 'protocol'
  return Object.keys(m)[0] || 'unknown'
}

/** Get the quoted (replied-to) message, if any. */
export function getQuoted(message: WAMessage): any {
  const ctx =
    message.message?.extendedTextMessage?.contextInfo ||
    message.message?.imageMessage?.contextInfo ||
    message.message?.videoMessage?.contextInfo
  return ctx?.quotedMessage as any
}

/** Text of the quoted message (empty string when not a reply). */
export function getQuotedText(message: WAMessage): string {
  const q = getQuoted(message) as any
  if (!q) return ''
  return getText({ key: {} as any, message: q } as WAMessage)
}

/** JIDs mentioned in this message (from contextInfo). */
export function getMentions(message: WAMessage): string[] {
  const ctx =
    message.message?.extendedTextMessage?.contextInfo ||
    message.message?.imageMessage?.contextInfo ||
    message.message?.videoMessage?.contextInfo
  return (ctx?.mentionedJid as string[]) || []
}

/** Is the bot mentioned in this message? */
export function isBotMentioned(message: WAMessage, botJid: string): boolean {
  const num = botJid.split('@')[0].split(':')[0]
  return getMentions(message).some((j) => j.split('@')[0].split(':')[0] === num)
}

/** Does this message reply to `target` (by stanzaId)? */
export function isReplyTo(message: WAMessage, target: WAMessage): boolean {
  const ctx =
    message.message?.extendedTextMessage?.contextInfo ||
    message.message?.imageMessage?.contextInfo ||
    message.message?.videoMessage?.contextInfo
  return !!ctx?.stanzaId && ctx.stanzaId === target.key.id
}

// ── sending ────────────────────────────────────

/** Safely reply to a message with excellent defaults. */
export async function reply(
  sock: Sock,
  message: WAMessage,
  content: string | AnyMessageContent,
  options: ReplyOptions = {},
): Promise<WAMessage | undefined> {
  const jid = getChatJid(message)
  const payload: AnyMessageContent = typeof content === 'string' ? { text: content } : content
  if (options.mentions?.length) {
    ;(payload as any).mentions = options.mentions.map((m) => toUserJid(m))
  }
  return sock.sendMessage(jid, payload, {
    quoted: options.quoted === false ? undefined : message,
    ephemeralExpiration: options.ephemeral,
  })
}

/** Send a message with optional human-like behavior (typing + delay) */
export async function send(
  sock: Sock,
  jid: string,
  content: string | AnyMessageContent,
  options: SendOptions = {},
): Promise<WAMessage | undefined> {
  const target = jid.includes('@') ? jid : toUserJid(jid)
  const payload: AnyMessageContent = typeof content === 'string' ? { text: content } : content
  if (options.mentions?.length) {
    ;(payload as any).mentions = toMentions(...options.mentions)
  }
  if (options.typing) {
    const duration = typeof options.typing === 'number' ? options.typing : undefined
    await simulateTyping(sock, target, duration)
  }
  if (options.delay) await humanDelay(options.delay[0], options.delay[1])
  return sock.sendMessage(target, payload, {
    quoted: undefined,
    ephemeralExpiration: options.ephemeral,
  })
}

/** React to a message with an emoji */
export async function react(sock: Sock, message: WAMessage, emoji: string): Promise<WAMessage | undefined> {
  return sock.sendMessage(getChatJid(message), { react: { text: emoji, key: message.key } })
}

/** Remove a reaction */
export async function unreact(sock: Sock, message: WAMessage): Promise<WAMessage | undefined> {
  return react(sock, message, '')
}

/** Mention users inside a text message easily. */
export async function mention(
  sock: Sock,
  jid: string,
  text: string,
  users: (string | number)[],
  options: SendOptions = {},
): Promise<WAMessage | undefined> {
  return send(sock, jid, { text, mentions: toMentions(...users) }, options)
}

/** Mention every participant (group tag-all). Pass participant JIDs. */
export async function mentionAll(
  sock: Sock,
  jid: string,
  text: string,
  participants: string[],
  options: SendOptions = {},
): Promise<WAMessage | undefined> {
  return send(sock, jid, { text, mentions: participants }, options)
}

/** Edit a previously sent message (if still editable) */
export async function editMessage(sock: Sock, original: WAMessage, newText: string): Promise<WAMessage | undefined> {
  return sock.sendMessage(getChatJid(original), { text: newText, edit: original.key })
}

/** Delete a message for everyone (where possible) */
export async function deleteMessage(sock: Sock, message: WAMessage): Promise<WAMessage | undefined> {
  return sock.sendMessage(getChatJid(message), { delete: message.key })
}

/** Forward a message */
export async function forward(sock: Sock, jid: string, message: WAMessage, force = false): Promise<WAMessage | undefined> {
  const target = jid.includes('@') ? jid : toUserJid(jid)
  return sock.sendMessage(target, { forward: message, force } as any)
}

/** Forward one message to many chats with pacing. */
export async function forwardMany(
  sock: Sock,
  jids: string[],
  message: WAMessage,
  opts: { delayMs?: number } = {},
): Promise<Array<WAMessage | undefined>> {
  const out: Array<WAMessage | undefined> = []
  for (const jid of jids) {
    out.push(await forward(sock, jid, message))
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs))
  }
  return out
}

/** Broadcast text to many chats (sequential, rate-safe). */
export async function broadcast(
  sock: Sock,
  jids: string[],
  content: string | AnyMessageContent,
  opts: { delayMs?: number } = {},
): Promise<Array<WAMessage | undefined>> {
  const out: Array<WAMessage | undefined> = []
  for (const jid of jids) {
    out.push(await send(sock, jid, content))
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs))
  }
  return out
}

// ── rich media senders ─────────────────────────

export async function sendImage(
  sock: Sock,
  jid: string,
  image: Buffer | { url: string },
  opts: { caption?: string; quoted?: WAMessage; mentions?: string[] } = {},
): Promise<WAMessage | undefined> {
  return sock.sendMessage(jid.includes('@') ? jid : toUserJid(jid), { image, caption: opts.caption, mentions: opts.mentions }, opts.quoted ? { quoted: opts.quoted } : undefined)
}

export async function sendVideo(
  sock: Sock,
  jid: string,
  video: Buffer | { url: string },
  opts: { caption?: string; gif?: boolean; quoted?: WAMessage; mentions?: string[] } = {},
): Promise<WAMessage | undefined> {
  return sock.sendMessage(
    jid.includes('@') ? jid : toUserJid(jid),
    { video, caption: opts.caption, gifPlayback: opts.gif, mentions: opts.mentions },
    opts.quoted ? { quoted: opts.quoted } : undefined,
  )
}

export async function sendAudio(
  sock: Sock,
  jid: string,
  audio: Buffer | { url: string },
  opts: { ptt?: boolean; quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  return sock.sendMessage(
    jid.includes('@') ? jid : toUserJid(jid),
    { audio, mimetype: opts.ptt ? 'audio/ogg; codecs=opus' : 'audio/mp4', ptt: opts.ptt },
    opts.quoted ? { quoted: opts.quoted } : undefined,
  )
}

/** Voice note shorthand (ptt = true). */
export async function sendVoiceNote(
  sock: Sock,
  jid: string,
  audio: Buffer | { url: string },
  opts: { quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  return sendAudio(sock, jid, audio, { ...opts, ptt: true })
}

export async function sendDocument(
  sock: Sock,
  jid: string,
  document: Buffer | { url: string },
  opts: { fileName?: string; mimetype?: string; caption?: string; quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  return sock.sendMessage(
    jid.includes('@') ? jid : toUserJid(jid),
    { document, fileName: opts.fileName || 'file', mimetype: opts.mimetype || 'application/octet-stream', caption: opts.caption },
    opts.quoted ? { quoted: opts.quoted } : undefined,
  )
}

// ── receipts / moderation ──────────────────────

/** Mark chat as read up to the given message. */
export async function markRead(sock: Sock, message: WAMessage): Promise<void> {
  await sock.readMessages([message.key])
}

/** Pin / unpin a message (Baileys >= 6.7 where supported). */
export async function pinMessage(sock: Sock, message: WAMessage, pin = true): Promise<void> {
  const fn = (sock as any).sendMessage
  void fn
  await (sock as any).chatModify?.({ pin: pin ? true : false }, getChatJid(message))
}

/** Star / unstar a message. */
export async function starMessage(sock: Sock, message: WAMessage, star = true): Promise<void> {
  await (sock as any).chatModify?.({ star: { messages: [{ id: message.key.id, fromMe: !!message.key.fromMe }], star }, }, getChatJid(message))
}

// ── type guards ────────────────────────────────

export function hasMedia(message: WAMessage): boolean {
  const m = message.message
  if (!m) return false
  return !!(m.imageMessage || m.videoMessage || m.audioMessage || m.documentMessage || m.stickerMessage)
}

export function isImage(message: WAMessage): boolean {
  return !!message.message?.imageMessage
}
export function isVideo(message: WAMessage): boolean {
  return !!message.message?.videoMessage
}
export function isAudio(message: WAMessage): boolean {
  return !!message.message?.audioMessage
}
export function isSticker(message: WAMessage): boolean {
  return !!message.message?.stickerMessage
}
export function isDocument(message: WAMessage): boolean {
  return !!message.message?.documentMessage
}
export function isPoll(message: WAMessage): boolean {
  return !!(message.message as any)?.pollCreationMessageV3 || !!(message.message as any)?.pollCreationMessage
}
