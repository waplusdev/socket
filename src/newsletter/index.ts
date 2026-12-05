/**
 * waplus — Channels / Newsletters 0.2.0
 * Thin, version-tolerant wrappers around Baileys newsletter APIs.
 *
 * Baileys newsletter method names drift between releases
 * (`newsletterFollow` vs `newsletterSubscribeWithInvite` etc),
 * so every helper here feature-detects and throws a helpful
 * error instead of crashing on an older/newer Baileys.
 */

import type { WAMessage } from '@whiskeysockets/baileys'

type Sock = Record<string, any>

function need(fn: any, name: string): (...a: any[]) => Promise<any> {
  if (typeof fn === 'function') return fn.bind(undefined)
  throw new Error(`${name} is not supported by your Baileys version — upgrade @whiskeysockets/baileys`)
}

function call(sock: Sock, names: string[], ...args: any[]): Promise<any> {
  for (const n of names) {
    if (typeof sock[n] === 'function') return sock[n](...args)
  }
  throw new Error(
    `None of [${names.join(', ')}] exist on your Baileys socket — upgrade @whiskeysockets/baileys for newsletter support`,
  )
}

/** Follow a channel. Accepts invite code or full JID. */
export async function followNewsletter(sock: Sock, idOrInvite: string): Promise<any> {
  return call(sock, ['newsletterFollow', 'newsletterSubscribeWithInvite'], idOrInvite)
}

/** Unfollow a channel. */
export async function unfollowNewsletter(sock: Sock, idOrInvite: string): Promise<any> {
  return call(sock, ['newsletterUnfollow', 'newsletterUnsubscribe'], idOrInvite)
}

/** Fetch channel metadata. */
export async function fetchNewsletterMeta(sock: Sock, idOrInvite: string, role = 'GUEST'): Promise<any> {
  return call(sock, ['newsletterMetadata', 'newsletterFetchMetadata'], 'invite', idOrInvite, role)
}

/** Send a plain-text update to a channel you admin. */
export async function sendToChannel(
  sock: Sock,
  channelJid: string,
  text: string,
  opts: { quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  if (typeof sock.sendMessage !== 'function') throw new Error('Socket has no sendMessage')
  void need
  return sock.sendMessage(channelJid, { text }, opts.quoted ? { quoted: opts.quoted } : undefined)
}

/** Mute / unmute channel notifications. */
export async function muteNewsletter(sock: Sock, jid: string): Promise<any> {
  return call(sock, ['newsletterMute', 'newsletterUpdateNotificationMode'], jid, 'MUTE')
}

export async function unmuteNewsletter(sock: Sock, jid: string): Promise<any> {
  return call(sock, ['newsletterUnmute', 'newsletterUpdateNotificationMode'], jid, 'UNMUTE')
}
