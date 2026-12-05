/**
 * Core types for waplus
 */

export type Jid = string

export type PhoneNumber = string

export interface NormalizedPhone {
  /** E.164 format without + (e.g. 2348012345678) */
  e164: string
  /** Full JID for WhatsApp (e.g. 2348012345678@s.whatsapp.net) */
  jid: string
  /** Country code (e.g. 234) */
  countryCode: string
  /** National number without country code */
  national: string
  /** Whether the number is valid */
  isValid: boolean
  /** Detected country if known */
  country?: 'NG' | 'US' | 'GH' | 'KE' | 'ZA' | 'OTHER'
}

export interface ReplyOptions {
  /** Quote the original message */
  quoted?: boolean
  /** Mentions to include */
  mentions?: string[]
  /** Ephemeral / disappearing message duration in seconds */
  ephemeral?: number
}

export interface SendOptions extends ReplyOptions {
  /** Simulate typing before sending */
  typing?: boolean | number
  /** Random delay range in ms before sending [min, max] */
  delay?: [number, number]
}

export interface StickerOptions {
  /** Pack name shown in sticker info */
  pack?: string
  /** Author name shown in sticker info */
  author?: string
  /** Categories / emojis */
  categories?: string[]
  /** Quality 0-100 */
  quality?: number
}

export interface HumanOptions {
  /** Min delay in ms */
  min?: number
  /** Max delay in ms */
  max?: number
}
