/**
 * waplus — Poll helpers
 * Create and work with WhatsApp polls cleanly.
 */

import type { WASocket, WAMessage } from '@whiskeysockets/baileys'
import { getChatJid } from '../message/index.js'

export interface PollOptions {
  /** Allow multiple answers */
  selectableCount?: number
  /** Quote a message */
  quoted?: WAMessage
}

/**
 * Send a poll.
 * @example
 * await sendPoll(sock, jid, 'Favorite language?', ['TypeScript', 'Go', 'Rust'])
 */
export async function sendPoll(
  sock: WASocket,
  jid: string,
  name: string,
  values: string[],
  options: PollOptions = {},
): Promise<WAMessage | undefined> {
  if (values.length < 2) {
    throw new Error('A poll needs at least 2 options')
  }
  if (values.length > 12) {
    throw new Error('WhatsApp polls support a maximum of 12 options')
  }

  return sock.sendMessage(
    jid,
    {
      poll: {
        name,
        values,
        selectableCount: options.selectableCount ?? 1,
      },
    },
    { quoted: options.quoted },
  )
}

/**
 * Reply to a message with a poll.
 */
export async function replyPoll(
  sock: WASocket,
  message: WAMessage,
  name: string,
  values: string[],
  options: Omit<PollOptions, 'quoted'> = {},
): Promise<WAMessage | undefined> {
  return sendPoll(sock, getChatJid(message), name, values, {
    ...options,
    quoted: message,
  })
}
