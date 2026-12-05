/**
 * waplus — Status / Stories 0.2.0
 * Post text/photo/video statuses + read helpers.
 */

import type { WAMessage } from '@whiskeysockets/baileys'

type Sock = {
  sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>
}

export const STATUS_JID = 'status@broadcast'

export async function sendStatusText(
  sock: Sock,
  text: string,
  opts: { backgroundColor?: string; font?: number } = {},
): Promise<WAMessage | undefined> {
  return sock.sendMessage(STATUS_JID, {
    text,
    textArgb: 0xffffffff,
    backgroundArgb: opts.backgroundColor ? parseInt(opts.backgroundColor.replace('#', '0xff'), 16) : 0xff0f766e,
    font: opts.font ?? 0,
  })
}

export async function sendStatusImage(
  sock: Sock,
  image: Buffer | { url: string },
  caption?: string,
): Promise<WAMessage | undefined> {
  return sock.sendMessage(STATUS_JID, { image, caption })
}

export async function sendStatusVideo(
  sock: Sock,
  video: Buffer | { url: string },
  caption?: string,
): Promise<WAMessage | undefined> {
  return sock.sendMessage(STATUS_JID, { video, caption })
}

/** Is this message a status update? */
export function isStatusMessage(message: WAMessage): boolean {
  return message.key.remoteJid === STATUS_JID
}
