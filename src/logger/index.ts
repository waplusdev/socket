/**
 * waplus — Logger 0.2.0
 * Tiny pretty logger (no pino/winston needed).
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent'

const ORDER: LogLevel[] = ['debug', 'info', 'warn', 'error', 'silent']

export interface Logger {
  debug: (...a: unknown[]) => void
  info: (...a: unknown[]) => void
  warn: (...a: unknown[]) => void
  error: (...a: unknown[]) => void
  child: (prefix: string) => Logger
}

export function createLogger(level: LogLevel = 'info', prefix = 'waplus'): Logger {
  const enabled = (l: LogLevel) => ORDER.indexOf(l) >= ORDER.indexOf(level)
  const stamp = () => new Date().toISOString().slice(11, 19)
  const fmt = (l: LogLevel, p: string) => `[${stamp()}][${p}][${l.toUpperCase()}]`
  const mk = (l: LogLevel, fn: (...a: unknown[]) => void) => (...a: unknown[]) => {
    if (enabled(l)) fn(fmt(l, prefix), ...a)
  }
  return {
    debug: mk('debug', console.debug),
    info: mk('info', console.log),
    warn: mk('warn', console.warn),
    error: mk('error', console.error),
    child: (p: string) => createLogger(level, `${prefix}:${p}`),
  }
}
