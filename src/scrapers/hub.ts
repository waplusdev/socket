/**
 * Provider-neutral scraper hub.
 *
 * The hub intentionally does not import community scraper code. Integrations are
 * registered by the application, so optional providers cannot add surprise
 * network calls, dependencies, or licensing obligations to WaPlus itself.
 */

export type ScraperCategory =
  | 'social'
  | 'video'
  | 'audio'
  | 'search'
  | 'image'
  | 'ai'
  | 'file'
  | 'anime'
  | 'games'
  | 'utility'
  | 'whatsapp'
  | 'other'

export type ScraperRisk = 'low' | 'moderate' | 'high' | 'unreviewed'

export interface ScraperDescriptor {
  id: string
  category: ScraperCategory
  description: string
  risk: ScraperRisk
  /** False means the descriptor is informational and has no bundled implementation. */
  available: boolean
  sourceFile?: string
  requires?: string[]
  notes?: string
}

export interface ScraperContext {
  signal: AbortSignal
  requestId: string
  startedAt: number
  /** Emit small, non-sensitive lifecycle events for logs/metrics. */
  emit(event: ScraperLifecycleEvent): void
}

export interface ScraperLifecycleEvent {
  type: 'start' | 'success' | 'error' | 'cancelled'
  providerId: string
  requestId: string
  elapsedMs?: number
  errorCode?: string
}

export type ScraperPlugin<TInput = unknown, TOutput = unknown> = {
  descriptor: ScraperDescriptor
  run(input: TInput, context: ScraperContext): Promise<TOutput> | TOutput
}

export interface ScraperHubOptions {
  /** Maximum concurrent plugin calls across one hub instance. Default: 4. */
  concurrency?: number
  /** Per-plugin timeout in milliseconds. Default: 15 seconds. */
  timeoutMs?: number
  /** Completed-value cache lifetime. Zero disables the cache. Default: 0. */
  cacheTtlMs?: number
  /** Upper bound for cached entries. Default: 128. */
  cacheMaxEntries?: number
  /** Optional event sink; do not log inputs or credentials here. */
  onEvent?: (event: ScraperLifecycleEvent) => void
}

export interface ScraperRunOptions {
  signal?: AbortSignal
  /** Use only for deterministic, non-sensitive inputs. */
  cacheKey?: string
}

export type ScraperOutcome<T = unknown> =
  | { ok: true; providerId: string; requestId: string; value: T; elapsedMs: number; cached: boolean }
  | { ok: false; providerId: string; requestId: string; error: ScraperHubError; elapsedMs: number }

export class ScraperHubError extends Error {
  readonly code: 'UNKNOWN_PROVIDER' | 'UNAVAILABLE' | 'TIMEOUT' | 'ABORTED' | 'PROVIDER_ERROR' | 'DUPLICATE_PROVIDER'
  readonly providerId?: string
  readonly cause?: unknown

  constructor(
    code: ScraperHubError['code'],
    message: string,
    options: { providerId?: string; cause?: unknown } = {},
  ) {
    super(message)
    this.name = 'ScraperHubError'
    this.code = code
    this.providerId = options.providerId
    this.cause = options.cause
  }
}

type CacheEntry = { expiresAt: number; value: unknown }

const makeId = () => `wh_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`

/**
 * Create an isolated registry for optional scrapers. Each instance has its own
 * plugins, semaphore, cache, and abort behavior; no process-global state leaks.
 */
export function createScraperHub(options: ScraperHubOptions = {}) {
  const concurrency = Math.max(1, Math.floor(options.concurrency ?? 4))
  const timeoutMs = Math.max(1, Math.floor(options.timeoutMs ?? 15_000))
  const cacheTtlMs = Math.max(0, Math.floor(options.cacheTtlMs ?? 0))
  const cacheMaxEntries = Math.max(1, Math.floor(options.cacheMaxEntries ?? 128))
  const plugins = new Map<string, ScraperPlugin<any, any>>()
  const cache = new Map<string, CacheEntry>()
  let active = 0
  const waiters: Array<() => void> = []

  const emit = (event: ScraperLifecycleEvent) => {
    try { options.onEvent?.(event) } catch { /* observability must not break scraping */ }
  }

  // A queued caller inherits the released permit without an intermediate
  // decrement/increment window that could let a newly arriving call overbook.
  const release = () => {
    const next = waiters.shift()
    if (next) next()
    else active = Math.max(0, active - 1)
  }

  const acquire = async (signal: AbortSignal) => {
    if (signal.aborted) throw new ScraperHubError('ABORTED', 'Scraper call was cancelled')
    if (active < concurrency) { active++; return }
    await new Promise<void>((resolve, reject) => {
      const wake = () => { cleanup(); resolve() }
      const abort = () => { cleanup(); reject(new ScraperHubError('ABORTED', 'Scraper call was cancelled')) }
      const cleanup = () => {
        signal.removeEventListener('abort', abort)
        const index = waiters.indexOf(wake)
        if (index >= 0) waiters.splice(index, 1)
      }
      waiters.push(wake)
      signal.addEventListener('abort', abort, { once: true })
    })
    if (signal.aborted) {
      release()
      throw new ScraperHubError('ABORTED', 'Scraper call was cancelled')
    }
  }

  const register = (plugin: ScraperPlugin<any, any>) => {
    const id = plugin?.descriptor?.id
    if (!id || !/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(id)) {
      throw new TypeError('Scraper descriptor id must be 1–64 letters, numbers, dots, underscores, or hyphens')
    }
    if (typeof plugin.run !== 'function') throw new TypeError(`Scraper plugin "${id}" must provide run()`)
    if (plugins.has(id)) throw new ScraperHubError('DUPLICATE_PROVIDER', `Scraper provider "${id}" is already registered`, { providerId: id })
    plugins.set(id, plugin)
    return () => { plugins.delete(id) }
  }

  const list = () => [...plugins.values()].map((plugin) => ({ ...plugin.descriptor }))

  const run = async <T = unknown>(providerId: string, input: unknown, runOptions: ScraperRunOptions = {}): Promise<ScraperOutcome<T>> => {
    const requestId = makeId()
    const startedAt = Date.now()
    const plugin = plugins.get(providerId)
    if (!plugin) {
      const error = new ScraperHubError('UNKNOWN_PROVIDER', `Unknown scraper provider "${providerId}"`, { providerId })
      return { ok: false, providerId, requestId, error, elapsedMs: Date.now() - startedAt }
    }
    if (!plugin.descriptor.available) {
      const error = new ScraperHubError('UNAVAILABLE', `Scraper provider "${providerId}" is catalogued but has no bundled implementation`, { providerId })
      return { ok: false, providerId, requestId, error, elapsedMs: Date.now() - startedAt }
    }

    const cacheKey = cacheTtlMs > 0 && runOptions.cacheKey ? `${providerId}:${runOptions.cacheKey}` : undefined
    if (cacheKey) {
      const entry = cache.get(cacheKey)
      if (entry && entry.expiresAt > Date.now()) {
        cache.delete(cacheKey); cache.set(cacheKey, entry)
        return { ok: true, providerId, requestId, value: entry.value as T, elapsedMs: Date.now() - startedAt, cached: true }
      }
      if (entry) cache.delete(cacheKey)
    }

    const controller = new AbortController()
    const relayAbort = () => controller.abort(runOptions.signal?.reason)
    if (runOptions.signal?.aborted) relayAbort()
    else runOptions.signal?.addEventListener('abort', relayAbort, { once: true })
    const timer = setTimeout(() => controller.abort(new Error('timeout')), timeoutMs)
    let acquired = false
    emit({ type: 'start', providerId, requestId })
    try {
      await acquire(controller.signal)
      acquired = true
      const context: ScraperContext = {
        signal: controller.signal,
        requestId,
        startedAt,
        emit: (event) => emit({ ...event, providerId, requestId }),
      }
      let onAbort: (() => void) | undefined
      const aborted = new Promise<never>((_, reject) => {
        onAbort = () => reject(controller.signal.reason ?? new Error('aborted'))
        if (controller.signal.aborted) onAbort()
        else controller.signal.addEventListener('abort', onAbort, { once: true })
      })
      const task = Promise.resolve().then(() => plugin.run(input, context))
      let value: unknown
      try { value = await Promise.race([task, aborted]) }
      finally { if (onAbort) controller.signal.removeEventListener('abort', onAbort) }
      if (controller.signal.aborted) throw controller.signal.reason ?? new Error('aborted')
      if (cacheKey) {
        cache.set(cacheKey, { expiresAt: Date.now() + cacheTtlMs, value })
        while (cache.size > cacheMaxEntries) cache.delete(cache.keys().next().value as string)
      }
      const elapsedMs = Date.now() - startedAt
      emit({ type: 'success', providerId, requestId, elapsedMs })
      return { ok: true, providerId, requestId, value: value as T, elapsedMs, cached: false }
    } catch (cause) {
      const timedOut = controller.signal.aborted && controller.signal.reason instanceof Error && controller.signal.reason.message === 'timeout'
      const aborted = controller.signal.aborted && !timedOut
      const error = new ScraperHubError(timedOut ? 'TIMEOUT' : aborted ? 'ABORTED' : 'PROVIDER_ERROR', timedOut ? `Scraper provider "${providerId}" timed out` : aborted ? `Scraper provider "${providerId}" was cancelled` : `Scraper provider "${providerId}" failed`, { providerId, cause })
      const elapsedMs = Date.now() - startedAt
      emit({ type: aborted ? 'cancelled' : 'error', providerId, requestId, elapsedMs, errorCode: error.code })
      return { ok: false, providerId, requestId, error, elapsedMs }
    } finally {
      clearTimeout(timer)
      runOptions.signal?.removeEventListener('abort', relayAbort)
      if (acquired) release()
    }
  }

  const runMany = async (
    calls: Array<{ providerId: string; input: unknown; options?: ScraperRunOptions }>,
    batchOptions: { signal?: AbortSignal } = {},
  ): Promise<Array<ScraperOutcome>> => Promise.all(calls.map((call) => run(call.providerId, call.input, {
    ...call.options,
    signal: call.options?.signal ?? batchOptions.signal,
  })))

  return { register, list, run, runMany, clearCache: () => cache.clear(), get size() { return plugins.size } }
}
