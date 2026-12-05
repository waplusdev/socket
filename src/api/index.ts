/**
 * waplus — resilient HTTP helpers for bot integrations.
 * Keeps API calls predictable with timeouts, retries, and typed responses.
 */

export interface ApiRequestOptions extends RequestInit {
  timeoutMs?: number
  retries?: number
  retryDelayMs?: number
}

export interface ApiClientOptions {
  baseUrl?: string
  headers?: Record<string, string>
  timeoutMs?: number
  retries?: number
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

function isRetryable(status: number): boolean {
  return status === 408 || status === 425 || status === 429 || status >= 500
}

export async function request<T = unknown>(
  url: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { timeoutMs = 15_000, retries = 2, retryDelayMs = 350, signal, ...init } = options
  let lastError: unknown

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    const onAbort = () => controller.abort()
    signal?.addEventListener('abort', onAbort, { once: true })

    try {
      const response = await fetch(url, { ...init, signal: controller.signal })
      const contentType = response.headers.get('content-type') || ''
      const body = contentType.includes('json')
        ? await response.json().catch(() => undefined)
        : await response.text().catch(() => undefined)

      if (!response.ok) {
        if (attempt < retries && isRetryable(response.status)) {
          await wait(retryDelayMs * 2 ** attempt)
          continue
        }
        throw new ApiError(`Request failed with ${response.status}`, response.status, body)
      }

      return body as T
    } catch (error) {
      lastError = error
      if (attempt >= retries || (error instanceof ApiError && !isRetryable(error.status))) {
        throw error
      }
      await wait(retryDelayMs * 2 ** attempt)
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Request failed')
}

export function createApiClient(options: ApiClientOptions = {}) {
  const baseUrl = options.baseUrl?.replace(/\/$/, '')
  return {
    request<T = unknown>(path: string, requestOptions: ApiRequestOptions = {}) {
      const url = path.startsWith('http') ? path : `${baseUrl || ''}/${path.replace(/^\//, '')}`
      const headers = new Headers(options.headers)
      new Headers(requestOptions.headers).forEach((value, key) => headers.set(key, value))
      return request<T>(url, {
        ...requestOptions,
        headers,
        timeoutMs: requestOptions.timeoutMs ?? options.timeoutMs,
        retries: requestOptions.retries ?? options.retries,
      })
    },
    get<T = unknown>(path: string, requestOptions?: ApiRequestOptions) {
      return this.request<T>(path, { ...requestOptions, method: 'GET' })
    },
    post<T = unknown>(path: string, body: unknown, requestOptions: ApiRequestOptions = {}) {
      const headers = new Headers(requestOptions.headers)
      if (!headers.has('content-type')) headers.set('content-type', 'application/json')
      return this.request<T>(path, {
        ...requestOptions,
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      })
    },
  }
}
