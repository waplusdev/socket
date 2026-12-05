import { describe, expect, it } from 'vitest'
import { createScraperHub, ScraperHubError } from '../src/scrapers/hub.js'
import { createWaPlusScraperHub } from '../src/scrapers/wa-hub.js'
import { suppliedScraperCatalog } from '../src/scrapers/catalog.js'
import { detectPlatform, validateScrapeUrl } from '../src/scrapers/index.js'

describe('scraper hub', () => {
  it('preloads WaPlus built-ins and inventories every supplied module without executing it', async () => {
    const hub = createWaPlusScraperHub()
    expect(hub.list().some((item) => item.id === 'open-graph' && item.available)).toBe(true)
    expect(hub.list().some((item) => item.id === 'youtube-download' && !item.available)).toBe(true)
    expect(suppliedScraperCatalog.length).toBeGreaterThanOrEqual(50)
    const outcome = await hub.run('youtube-download', 'https://youtube.com/watch?v=test')
    expect(outcome.ok).toBe(false)
    if (!outcome.ok) expect(outcome.error.code).toBe('UNAVAILABLE')
  })

  it('returns typed errors for missing providers and rejects duplicate registration', async () => {
    const hub = createScraperHub()
    const missing = await hub.run('missing', null)
    expect(missing.ok).toBe(false)
    if (!missing.ok) expect(missing.error.code).toBe('UNKNOWN_PROVIDER')
    const plugin = { descriptor: { id: 'echo', category: 'other' as const, description: 'echo', risk: 'low' as const, available: true }, run: (x: unknown) => x }
    hub.register(plugin)
    expect(() => hub.register(plugin)).toThrowError(ScraperHubError)
  })

  it('bounds parallel work and returns outcomes in input order', async () => {
    const hub = createScraperHub({ concurrency: 2 })
    let active = 0
    let peak = 0
    hub.register({
      descriptor: { id: 'delay', category: 'other', description: 'delay', risk: 'low', available: true },
      run: async (input) => {
        active++
        peak = Math.max(peak, active)
        await new Promise((resolve) => setTimeout(resolve, 8))
        active--
        return input
      },
    })
    const outcomes = await hub.runMany([1, 2, 3, 4].map((input) => ({ providerId: 'delay', input })))
    expect(peak).toBe(2)
    expect(outcomes.map((result) => result.ok && result.value)).toEqual([1, 2, 3, 4])
  })

  it('caches only with an explicit key and configured TTL', async () => {
    const hub = createScraperHub({ cacheTtlMs: 1000 })
    let count = 0
    hub.register({
      descriptor: { id: 'counter', category: 'other', description: 'counter', risk: 'low', available: true },
      run: () => ++count,
    })
    const first = await hub.run<number>('counter', null, { cacheKey: 'same' })
    const second = await hub.run<number>('counter', null, { cacheKey: 'same' })
    expect(first.ok && first.value).toBe(1)
    expect(second.ok && second.value).toBe(1)
    expect(second.ok && second.cached).toBe(true)
  })

  it('enforces timeout even when a provider ignores cancellation', async () => {
    const hub = createScraperHub({ timeoutMs: 5 })
    hub.register({
      descriptor: { id: 'slow', category: 'other', description: 'slow', risk: 'low', available: true },
      run: async () => new Promise((resolve) => setTimeout(() => resolve('late'), 30)),
    })
    const outcome = await hub.run('slow', null)
    expect(outcome.ok).toBe(false)
    if (!outcome.ok) expect(outcome.error.code).toBe('TIMEOUT')
  })

  it('fails closed on loopback and credential-bearing URL inputs', async () => {
    await expect(validateScrapeUrl('http://127.0.0.1/private')).rejects.toThrow(/Private or reserved/)
    await expect(validateScrapeUrl('http://[::1]/private')).rejects.toThrow(/Private or reserved/)
    await expect(validateScrapeUrl('http://user:pass@example.com')).rejects.toThrow(/credentials/)
    await expect(validateScrapeUrl('file:///etc/passwd')).rejects.toThrow(/http\(s\)/)
  })

  it('does not classify deceptive hostname suffixes as social platforms', () => {
    expect(detectPlatform('https://youtube.com.attacker.example/watch?v=x')).toBe('unknown')
    expect(detectPlatform('https://notinstagram.com/p/x')).toBe('unknown')
  })
})
