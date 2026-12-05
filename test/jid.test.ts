import { describe, it, expect } from 'vitest'
import {
  normalizePhone,
  toUserJid,
  formatPhone,
  isSameUser,
  cleanPhone,
  isUserJid,
  isGroupJid,
} from '../src/jid/index.js'

describe('normalizePhone', () => {
  it('handles Nigerian local format', () => {
    const result = normalizePhone('08012345678')
    expect(result.e164).toBe('2348012345678')
    expect(result.jid).toBe('2348012345678@s.whatsapp.net')
    expect(result.country).toBe('NG')
    expect(result.isValid).toBe(true)
  })

  it('handles Nigerian international format', () => {
    const result = normalizePhone('+234 801 234 5678')
    expect(result.e164).toBe('2348012345678')
    expect(result.country).toBe('NG')
  })

  it('handles already E.164 Nigerian', () => {
    const result = normalizePhone('2348012345678')
    expect(result.e164).toBe('2348012345678')
    expect(result.isValid).toBe(true)
  })
})

describe('toUserJid', () => {
  it('converts phone to jid', () => {
    expect(toUserJid('08012345678')).toBe('2348012345678@s.whatsapp.net')
  })

  it('returns jid as-is', () => {
    expect(toUserJid('2348012345678@s.whatsapp.net')).toBe('2348012345678@s.whatsapp.net')
  })
})

describe('formatPhone', () => {
  it('formats Nigerian numbers nicely', () => {
    expect(formatPhone('2348012345678')).toBe('+234 801 234 5678')
  })
})

describe('isSameUser', () => {
  it('compares different formats correctly', () => {
    expect(isSameUser('08012345678', '2348012345678')).toBe(true)
    expect(isSameUser('08012345678', '2348012345678@s.whatsapp.net')).toBe(true)
  })
})

describe('jid type checks', () => {
  it('detects user and group jids', () => {
    expect(isUserJid('2348012345678@s.whatsapp.net')).toBe(true)
    expect(isGroupJid('123456789@g.us')).toBe(true)
    expect(isUserJid('123456789@g.us')).toBe(false)
  })
})
