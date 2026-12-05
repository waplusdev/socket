import { describe, expect, it } from 'vitest'
import {
  getMessageType,
  getQuotedText,
  getMentions,
  isGroupMessage,
} from '../src/message/index.js'
import { LruCache } from '../src/cache/index.js'
import {
  previewCard,
  detectPlatform,
  extractUrls,
} from '../src/scrapers/index.js'
import { table, menu, escape, header } from '../src/text/index.js'
import { timeAgo, parseDuration, formatDuration } from '../src/utils/index.js'
import { buildVCard } from '../src/contact/index.js'
import { formatPairingCode } from '../src/auth/index.js'
import { MessageStore } from '../src/store/index.js'

describe('message 0.2.0 helpers', () => {
  it('detects message types', () => {
    expect(getMessageType({ key: {}, message: { conversation: 'hi' } } as any)).toBe('text')
    expect(getMessageType({ key: {}, message: { imageMessage: {} } } as any)).toBe('image')
    expect(getMessageType({ key: {}, message: {} } as any)).toBe('unknown')
  })

  it('returns empty quoted text when not a reply', () => {
    expect(getQuotedText({ key: {}, message: { conversation: 'hi' } } as any)).toBe('')
  })

  it('reads mentions safely', () => {
    expect(getMentions({ key: {}, message: { conversation: 'hi' } } as any)).toEqual([])
  })

  it('detects group messages', () => {
    expect(isGroupMessage({ key: { remoteJid: '123@g.us' } } as any)).toBe(true)
    expect(isGroupMessage({ key: { remoteJid: '2348012345678@s.whatsapp.net' } } as any)).toBe(false)
  })
})

describe('cache', () => {
  it('stores and expires', async () => {
    const c = new LruCache<string>({ maxSize: 2, ttlMs: 50 })
    c.set('a', '1')
    expect(c.get('a')).toBe('1')
    await new Promise((r) => setTimeout(r, 70))
    expect(c.get('a')).toBeUndefined()
  })

  it('getOrFetch caches', async () => {
    const c = new LruCache<number>()
    let calls = 0
    const v1 = await c.getOrFetch('k', async () => (++calls, 42))
    const v2 = await c.getOrFetch('k', async () => (++calls, 99))
    expect(v1).toBe(42)
    expect(v2).toBe(42)
    expect(calls).toBe(1)
  })
})

describe('scrapers 0.2.0', () => {
  it('detects platforms', () => {
    expect(detectPlatform('https://www.youtube.com/watch?v=abc')).toBe('youtube')
    expect(detectPlatform('https://youtu.be/abc')).toBe('youtube')
    expect(detectPlatform('https://www.tiktok.com/@x/video/123')).toBe('tiktok')
    expect(detectPlatform('https://www.instagram.com/p/abc/')).toBe('instagram')
    expect(detectPlatform('https://x.com/user/status/123')).toBe('x')
    expect(detectPlatform('https://example.com')).toBe('unknown')
  })

  it('builds preview cards', () => {
    const card = previewCard({ url: 'https://example.com', title: 'Hello', siteName: 'Example' })
    expect(card).toContain('*Hello*')
    expect(card).toContain('https://example.com')
  })

  it('extracts urls', () => {
    expect(extractUrls('see https://example.com and https://example.com')).toEqual(['https://example.com'])
  })
})

describe('text 0.2.0', () => {
  it('builds tables', () => {
    const t = table([['a', 'b'], ['cc', 'd']])
    expect(t).toContain('```')
  })
  it('builds menus', () => {
    expect(menu('Help', { General: ['.ping'] })).toContain('.ping')
  })
  it('escapes markdown', () => {
    expect(escape('*hi*')).toContain('\\*')
  })
  it('renders headers', () => {
    expect(header('Hi')).toContain('Hi')
  })
})

describe('utils 0.2.0', () => {
  it('timeAgo works', () => {
    expect(timeAgo(Date.now())).toBe('just now')
  })
  it('parses durations', () => {
    expect(parseDuration('5m')).toBe(300_000)
    expect(parseDuration('2h')).toBe(7_200_000)
    expect(parseDuration('10s')).toBe(10_000)
  })
  it('formats durations', () => {
    expect(formatDuration(3661_000)).toContain('1h')
  })
})

describe('contact + auth', () => {
  it('builds vcards', () => {
    const v = buildVCard('08012345678', 'Test User')
    expect(v).toContain('BEGIN:VCARD')
    expect(v).toContain('2348012345678')
  })
  it('formats pairing codes', () => {
    expect(formatPairingCode('abcd1234')).toBe('ABCD-1234')
  })
})

describe('store 0.2.0 search', () => {
  it('searches cached text', () => {
    const store = new MessageStore()
    store.set({ key: { remoteJid: 'a@s.whatsapp.net', id: '1' }, message: { conversation: 'hello premium world' } } as any)
    expect(store.search('premium')).toHaveLength(1)
    expect(store.search('missing')).toHaveLength(0)
  })
})
