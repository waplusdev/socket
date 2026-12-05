/**
 * waplus — JID & Phone Number utilities
 * The cleanest way to handle WhatsApp identifiers and phone numbers.
 */

import type { Jid as JidType, NormalizedPhone } from '../types/index.js'

const WA_SUFFIX = '@s.whatsapp.net'
const GROUP_SUFFIX = '@g.us'
const LID_SUFFIX = '@lid'
const NEWSLETTER_SUFFIX = '@newsletter'
const BROADCAST_SUFFIX = '@broadcast'
const STATUS_JID = 'status@broadcast'

/** Known country codes we care about (especially Africa + US) */
const COUNTRY_CODES: Record<string, { code: string; lengths: number[] }> = {
  NG: { code: '234', lengths: [10] },      // Nigeria
  US: { code: '1', lengths: [10] },        // United States
  GH: { code: '233', lengths: [9] },       // Ghana
  KE: { code: '254', lengths: [9] },       // Kenya
  ZA: { code: '27', lengths: [9] },        // South Africa
  GB: { code: '44', lengths: [10] },       // UK
  IN: { code: '91', lengths: [10] },       // India
  BR: { code: '55', lengths: [10, 11] },   // Brazil
}

/**
 * Clean a phone number string — remove spaces, dashes, parentheses, plus signs etc.
 */
export function cleanPhone(input: string): string {
  return input.replace(/[\s\-\(\)\.+]/g, '').replace(/^00/, '')
}

/**
 * Detect country from a cleaned phone number.
 */
function detectCountry(cleaned: string): NormalizedPhone['country'] {
  if (cleaned.startsWith('234') || (cleaned.length === 11 && cleaned.startsWith('0'))) return 'NG'
  if (cleaned.startsWith('1') && cleaned.length === 11) return 'US'
  if (cleaned.startsWith('233')) return 'GH'
  if (cleaned.startsWith('254')) return 'KE'
  if (cleaned.startsWith('27')) return 'ZA'
  return 'OTHER'
}

/**
 * Normalize any phone number input into a consistent structure.
 * Handles Nigerian numbers extremely well (0xxxxxxxxxx, +234, 234, etc.)
 *
 * @example
 * normalizePhone('08012345678')        // Nigerian local
 * normalizePhone('+234 801 234 5678')  // International
 * normalizePhone('2348012345678')      // Already E.164-ish
 */
export function normalizePhone(input: string | number): NormalizedPhone {
  let cleaned = cleanPhone(String(input))

  // Handle Nigerian local format (starts with 0)
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    cleaned = '234' + cleaned.slice(1)
  }

  // Handle US local format
  if (cleaned.length === 10 && !cleaned.startsWith('0')) {
    // Assume US if 10 digits and no country code feel
    const maybeUs = '1' + cleaned
    if (maybeUs.length === 11) cleaned = maybeUs
  }

  const country = detectCountry(cleaned)
  let countryCode = ''
  let national = cleaned

  if (country === 'NG') {
    countryCode = '234'
    national = cleaned.startsWith('234') ? cleaned.slice(3) : cleaned
  } else if (country === 'US') {
    countryCode = '1'
    national = cleaned.startsWith('1') ? cleaned.slice(1) : cleaned
  } else {
    // Best effort: take first 1-3 digits as country code
    for (const len of [3, 2, 1]) {
      const possible = cleaned.slice(0, len)
      const found = Object.values(COUNTRY_CODES).find(c => c.code === possible)
      if (found) {
        countryCode = found.code
        national = cleaned.slice(len)
        break
      }
    }
  }

  const e164 = countryCode ? `${countryCode}${national}` : cleaned
  const isValid = e164.length >= 10 && e164.length <= 15 && /^\d+$/.test(e164)

  return {
    e164,
    jid: `${e164}${WA_SUFFIX}`,
    countryCode,
    national,
    isValid,
    country,
  }
}

/**
 * Convert anything (phone, jid, lid) into a proper user JID.
 */
export function toUserJid(input: string | number): JidType {
  const str = String(input).trim()

  if (str.endsWith(WA_SUFFIX) || str.endsWith(LID_SUFFIX)) {
    return str
  }

  if (str.endsWith(GROUP_SUFFIX) || str.endsWith(NEWSLETTER_SUFFIX)) {
    throw new Error(`Expected a user JID or phone number, got group/newsletter: ${str}`)
  }

  return normalizePhone(str).jid
}

/**
 * Convert to a group JID (adds @g.us if needed)
 */
export function toGroupJid(input: string): JidType {
  const str = input.trim()
  if (str.endsWith(GROUP_SUFFIX)) return str
  if (str.includes('@')) {
    throw new Error(`Invalid group identifier: ${str}`)
  }
  return `${str}${GROUP_SUFFIX}`
}

/**
 * Check if a JID is a user (not group/broadcast/etc)
 */
export function isUserJid(jid: string): boolean {
  return jid.endsWith(WA_SUFFIX) || jid.endsWith(LID_SUFFIX)
}

/**
 * Check if a JID is a group
 */
export function isGroupJid(jid: string): boolean {
  return jid.endsWith(GROUP_SUFFIX)
}

/**
 * Check if a JID is a newsletter/channel
 */
export function isNewsletterJid(jid: string): boolean {
  return jid.endsWith(NEWSLETTER_SUFFIX)
}

/**
 * Check if a JID is status broadcast
 */
export function isStatusJid(jid: string): boolean {
  return jid === STATUS_JID || jid.endsWith(BROADCAST_SUFFIX)
}

/**
 * Extract the raw number/id part from a JID
 */
export function jidToNumber(jid: string): string {
  return jid.split('@')[0] || jid
}

/**
 * Compare two JIDs / phones for equality (handles different formats)
 */
export function isSameUser(a: string | number, b: string | number): boolean {
  try {
    const jidA = toUserJid(a)
    const jidB = toUserJid(b)
    return jidA === jidB || jidToNumber(jidA) === jidToNumber(jidB)
  } catch {
    return false
  }
}

/**
 * Format a number nicely for display (especially Nigerian numbers)
 * @example formatPhone('2348012345678') → '+234 801 234 5678'
 */
export function formatPhone(input: string | number, style: 'international' | 'national' = 'international'): string {
  const { e164, countryCode, national, country } = normalizePhone(input)

  if (style === 'national' && country === 'NG') {
    return `0${national}`
  }

  if (country === 'NG') {
    // +234 801 234 5678
    const p1 = national.slice(0, 3)
    const p2 = national.slice(3, 6)
    const p3 = national.slice(6)
    return `+${countryCode} ${p1} ${p2} ${p3}`
  }

  if (country === 'US') {
    const p1 = national.slice(0, 3)
    const p2 = national.slice(3, 6)
    const p3 = national.slice(6)
    return `+${countryCode} (${p1}) ${p2}-${p3}`
  }

  return `+${e164}`
}

/**
 * Create a mention-friendly JID list from mixed inputs
 */
export function toMentions(...inputs: (string | number)[]): string[] {
  return inputs.map(i => toUserJid(i))
}

// Convenience re-exports of constants
export const Jid = {
  USER_SUFFIX: WA_SUFFIX,
  GROUP_SUFFIX,
  LID_SUFFIX,
  NEWSLETTER_SUFFIX,
  STATUS: STATUS_JID,
} as const
