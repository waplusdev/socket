/**
 * waplus — Contacts & vCards 0.2.0
 */

import type { WAMessage } from '@whiskeysockets/baileys'
import { normalizePhone } from '../jid/index.js'

type Sock = {
  sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>
  onWhatsApp?: (...jids: string[]) => Promise<Array<{ jid: string; exists: boolean }>>
}

function target(jid: string): string {
  return jid.includes('@') ? jid : normalizePhone(jid).jid
}

/** Build a minimal vCard string. */
export function buildVCard(phone: string | number, displayName: string, org?: string): string {
  const num = normalizePhone(phone).e164
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${displayName}`,
    org ? `ORG:${org};` : undefined,
    `TEL;type=CELL;type=VOICE;waid=${num}:+${num}`,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\n')
}

/** Send a single contact card. */
export async function sendContact(
  sock: Sock,
  jid: string,
  phone: string | number,
  displayName: string,
  opts: { quoted?: WAMessage; org?: string } = {},
): Promise<WAMessage | undefined> {
  const vcard = buildVCard(phone, displayName, opts.org)
  return sock.sendMessage(target(jid), { contacts: { displayName, contacts: [{ vcard }] } }, opts.quoted ? { quoted: opts.quoted } : undefined)
}

/** Send multiple contacts in one message. */
export async function sendContacts(
  sock: Sock,
  jid: string,
  list: Array<{ phone: string | number; name: string; org?: string }>,
  opts: { quoted?: WAMessage } = {},
): Promise<WAMessage | undefined> {
  const displayName = list.map((c) => c.name).join(', ')
  const contacts = list.map((c) => ({ vcard: buildVCard(c.phone, c.name, c.org) }))
  return sock.sendMessage(target(jid), { contacts: { displayName, contacts } }, opts.quoted ? { quoted: opts.quoted } : undefined)
}

/** Pretty display name: pushName → notify → number fallback. */
export function getDisplayName(message: WAMessage, fallback = 'Unknown'): string {
  return (message as any).pushName || (message as any).notify || (message.key.participant || message.key.remoteJid || fallback)
}

/** Check if numbers are on WhatsApp (requires socket with onWhatsApp). */
export async function checkOnWhatsApp(
  sock: Sock,
  phones: Array<string | number>,
): Promise<Array<{ phone: string; jid: string; exists: boolean }>> {
  if (typeof sock.onWhatsApp !== 'function') throw new Error('checkOnWhatsApp needs sock.onWhatsApp (Baileys >= 6)')
  const jids = phones.map((p) => normalizePhone(p).jid)
  const res = await sock.onWhatsApp(...jids)
  return res.map((r, i) => ({ phone: normalizePhone(phones[i]).e164, jid: r.jid, exists: !!r.exists }))
}
