/**
 * waplus — Cache 0.2.0
 * Minimal TTL LRU cache for scrapers, API results, group metadata…
 */

export interface CacheOptions {
  maxSize?: number
  ttlMs?: number
}

export class LruCache<T = unknown> {
  private readonly map = new Map<string, { value: T; at: number }>()
  private readonly maxSize: number
  private readonly ttlMs: number

  constructor(options: CacheOptions = {}) {
    this.maxSize = options.maxSize ?? 500
    this.ttlMs = options.ttlMs ?? 5 * 60 * 1000
  }

  get(key: string): T | undefined {
    const e = this.map.get(key)
    if (!e) return undefined
    if (Date.now() - e.at > this.ttlMs) {
      this.map.delete(key)
      return undefined
    }
    this.map.delete(key)
    this.map.set(key, e)
    return e.value
  }

  set(key: string, value: T): void {
    this.map.delete(key)
    this.map.set(key, { value, at: Date.now() })
    if (this.map.size > this.maxSize) {
      const first = this.map.keys().next().value
      if (first) this.map.delete(first)
    }
  }

  has(key: string): boolean {
    return this.get(key) !== undefined
  }

  clear(): void {
    this.map.clear()
  }

  get size(): number {
    return this.map.size
  }

  /** Get cached value or compute + store it. */
  async getOrFetch(key: string, fn: () => Promise<T>): Promise<T> {
    const hit = this.get(key)
    if (hit !== undefined) return hit
    const value = await fn()
    this.set(key, value)
    return value
  }
}
