/**
 * waplus — General utilities 0.2.0
 */

export function formatNaira(amount: number | string, options?: { decimals?: number; symbol?: boolean }): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  const decimals = options?.decimals ?? 0
  const showSymbol = options?.symbol !== false
  const formatted = new Intl.NumberFormat('en-NG', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(num)
  return showSymbol ? `₦${formatted}` : formatted
}

export function formatUSD(amount: number | string, options?: { decimals?: number }): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  const decimals = options?.decimals ?? 2
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(num)
}

export function pick<T>(arr: T[]): T {
  if (arr.length === 0) throw new Error('Cannot pick from empty array')
  return arr[Math.floor(Math.random() * arr.length)]
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size))
  return result
}

export async function retry<T>(fn: () => Promise<T>, options: { retries?: number; delayMs?: number; factor?: number } = {}): Promise<T> {
  const retries = options.retries ?? 3
  const delayMs = options.delayMs ?? 1000
  const factor = options.factor ?? 2
  let lastError: unknown
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn()
    } catch (err) {
      lastError = err
      if (attempt < retries) await new Promise((r) => setTimeout(r, delayMs * Math.pow(factor, attempt)))
    }
  }
  throw lastError
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function uid(length = 12): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) result += chars[Math.floor(Math.random() * chars.length)]
  return result
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 1) + '…'
}

// ── 0.2.0 ──────────────────────────────────────

/** "2m ago", "3h ago"… for last-seen / message timestamps. */
export function timeAgo(date: Date | number): string {
  const diff = Date.now() - (date instanceof Date ? date.getTime() : date)
  const s = Math.floor(diff / 1000)
  if (s < 5) return 'just now'
  if (s < 60) return `${s}s ago`
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.floor(h / 24)
  if (d < 30) return `${d}d ago`
  return new Date(date instanceof Date ? date : date).toLocaleDateString()
}

/** Format date for bot messages (defaults to en-GB day Mon year). */
export function formatDate(date: Date | number = new Date(), locale = 'en-GB', opts: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', ...opts }).format(date instanceof Date ? date : new Date(date))
}

/** Parse "10s" | "5m" | "2h" | "1d" into milliseconds. */
export function parseDuration(input: string): number {
  const m = input.trim().toLowerCase().match(/^(\d+)\s*(ms|s|m|h|d)?$/)
  if (!m) throw new Error(`Invalid duration: ${input}`)
  const n = Number(m[1])
  switch (m[2] || 's') {
    case 'ms': return n
    case 'm': return n * 60_000
    case 'h': return n * 3_600_000
    case 'd': return n * 86_400_000
    default: return n * 1000
  }
}

/** Format ms as "1h 2m 3s". */
export function formatDuration(ms: number): string {
  const s = Math.floor(ms / 1000)
  const parts: string[] = []
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h) parts.push(`${h}h`)
  if (m) parts.push(`${m}m`)
  if (sec || parts.length === 0) parts.push(`${sec}s`)
  return parts.join(' ')
}

/** Sleep helper re-exported for convenience. */
export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

/** Capitalize first letter. */
export function capitalize(text: string): string {
  return text ? text[0].toUpperCase() + text.slice(1) : text
}

/** Hash a string to a stable unsigned int (for sharding / colors). */
export function hashString(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
