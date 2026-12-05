import { describe, expect, it } from 'vitest'
import { DeliveryQueue } from '../src/queue/index.js'
import { extractUrls } from '../src/scrapers/index.js'
import { TypedEventBus } from '../src/events/index.js'

describe('DeliveryQueue', () => {
  it('runs queued work and exposes lifecycle counts', async () => {
    const queue = new DeliveryQueue({ concurrency: 1 })
    const results = await Promise.all([
      queue.add(async () => 'first'),
      queue.add(async () => 'second'),
    ])
    expect(results).toEqual(['first', 'second'])
    expect(queue.size).toBe(0)
    expect(queue.running).toBe(0)
  })
})

describe('scrapers', () => {
  it('extracts and de-duplicates public URLs', () => {
    expect(extractUrls('See https://example.com and https://example.com now')).toEqual(['https://example.com'])
  })
})

describe('TypedEventBus', () => {
  it('emits typed payloads and supports unsubscribe', async () => {
    const events = new TypedEventBus<{ received: { id: string } }>()
    const ids: string[] = []
    const unsubscribe = events.on('received', payload => ids.push(payload.id))
    await events.emit('received', { id: 'one' })
    unsubscribe()
    await events.emit('received', { id: 'two' })
    expect(ids).toEqual(['one'])
  })
})
