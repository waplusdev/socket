/**
 * waplus — Multi-provider Baileys compatibility layer (0.3.0)
 * ─────────────────────────────────────────────────────────────
 * One API that works across Baileys forks:
 *   - @whiskeysockets/baileys (upstream)
 *   - @musteqeem/baileys
 *   - plogme (provider id "plogme" / package "plogme-baileys")
 *   - xadon  (provider id "xadon"  / package "@xadon/baileys")
 *
 * Design: waplus never imports a provider statically. Sockets are treated
 * structurally (`AnySock = any`), so ANY fork whose socket exposes the
 * standard surface (`ev.on`, `sendMessage`, `groupMetadata`, `user`, …)
 * works without reinstalling waplus.
 */

/** Provider ids recognised by waplus. */
export type SocketProviderId = 'whiskeysockets' | 'musteqeem' | 'plogme' | 'xadon' | 'unknown' | 'custom'

/** npm package names tried (in order) by resolveBaileysImport(). */
export const SUPPORTED_SOCKET_PACKAGES = [
  '@whiskeysockets/baileys',
  '@musteqeem/baileys',
  'plogme-baileys',
  'plogme',
  '@xadon/baileys',
  'xadon-baileys',
  'baileys',
] as const

export type SocketPackageName = (typeof SUPPORTED_SOCKET_PACKAGES)[number]

/** Minimal structural socket surface waplus needs. Any fork qualifies. */
export interface AnySock {
  ev?: any
  user?: any
  sendMessage?: (...args: any[]) => Promise<any>
  [key: string]: any
}

export interface DetectedProvider {
  /** Normalised provider id. */
  id: SocketProviderId
  /** Best-effort version string when exposed by the socket/package. */
  version?: string
  /** Raw hint the detection was based on (socket field or package name). */
  hint?: string
}

/**
 * Detect which Baileys fork a live socket came from.
 * Never throws — returns `{ id: 'unknown' }` when nothing matches.
 */
export function detectSocketProvider(sock: AnySock | null | undefined): DetectedProvider {
  if (!sock || typeof sock !== 'object') return { id: 'unknown' }
  const candidates: Array<string | undefined> = [
    (sock as any)?.providerId,
    (sock as any)?.provider,
    (sock as any)?.fork,
    (sock as any)?.brand,
    (sock as any)?.type,
    (sock as any)?.ev?._providerId,
    (sock as any)?.__provider,
  ]
  const hay = candidates
    .filter((v): v is string => typeof v === 'string')
    .map((v) => v.toLowerCase())
    .join(' | ')
  const has = (...needles: string[]) => needles.some((n) => hay.includes(n))
  if (has('musteqeem')) return { id: 'musteqeem', hint: hay || undefined }
  if (has('plogme')) return { id: 'plogme', hint: hay || undefined }
  if (has('xadon')) return { id: 'xadon', hint: hay || undefined }
  if (has('whiskeysocket')) return { id: 'whiskeysockets', hint: hay || undefined }
  // Heuristic: upstream sockets expose `ws` + `ev` + `authState`-ish creds updater.
  if (sock.ev && typeof sock.ev?.on === 'function' && typeof sock.sendMessage === 'function') {
    return { id: 'unknown', hint: 'standard-baileys-surface' }
  }
  return { id: 'unknown' }
}

/**
 * True when the value looks like a usable Baileys-compatible socket,
 * regardless of fork.
 */
export function isCompatibleSocket(sock: any): sock is AnySock {
  return (
    !!sock &&
    typeof sock === 'object' &&
    !!sock.ev &&
    typeof sock.ev?.on === 'function' &&
    typeof sock.sendMessage === 'function'
  )
}

/** Throw a helpful error when a socket is not Baileys-compatible. */
export function assertCompatibleSocket(sock: any, label = 'socket'): asserts sock is AnySock {
  if (!isCompatibleSocket(sock)) {
    throw new TypeError(
      `[waplus] ${label} is not a Baileys-compatible socket ` +
        `(expected ev.on + sendMessage; works with ${SUPPORTED_SOCKET_PACKAGES.slice(0, 4).join(', ')}, …).`,
    )
  }
}

/** Result of resolveBaileysImport(). */
export interface ResolvedBaileys {
  packageName: string
  module: any
  makeWASocket: any
  useMultiFileAuthState?: any
  DisconnectReason?: any
}

/**
 * Dynamically import the first available Baileys fork.
 * Pass `preferred` to control priority, e.g.
 * `resolveBaileysImport(['@musteqeem/baileys', '@whiskeysockets/baileys'])`.
 *
 * Uses `createRequire`-free dynamic import so it works from ESM and CJS.
 * Never installs anything — it only imports what is already installed.
 */
export async function resolveBaileysImport(preferred?: string[]): Promise<ResolvedBaileys> {
  const order = [...(preferred ?? []), ...SUPPORTED_SOCKET_PACKAGES.filter((p) => !(preferred ?? []).includes(p))]
  let lastError: unknown = null
  for (const packageName of order) {
    try {
      const module = await import(packageName)
      const makeWASocket = (module as any).default ?? (module as any).makeWASocket
      if (typeof makeWASocket !== 'function') {
        lastError = new Error(`Package "${packageName}" did not export a socket factory`)
        continue
      }
      return {
        packageName,
        module,
        makeWASocket,
        useMultiFileAuthState: (module as any).useMultiFileAuthState,
        DisconnectReason: (module as any).DisconnectReason,
      }
    } catch (err) {
      lastError = err
    }
  }
  throw new Error(
    `[waplus] No Baileys provider found. Install one of: ${SUPPORTED_SOCKET_PACKAGES.join(', ')}. ` +
      `Original error: ${(lastError as Error)?.message ?? lastError}`,
  )
}

/**
 * Capability probe — Baileys forks rename a few methods
 * (notably newsletter/channel APIs). Probe once, branch cleanly.
 */
export interface SocketCapabilities {
  provider: DetectedProvider
  hasSendMessage: boolean
  hasGroupMetadata: boolean
  hasNewsletterFollow: boolean
  hasNewsletterUnfollow: boolean
  hasFetchNewsletterMeta: boolean
  hasPairingCodeRequest: boolean
  hasSendPresenceUpdate: boolean
  hasChatModify: boolean
  hasUpdateProfile: boolean
}

const METHOD_ALIASES: Record<string, string[]> = {
  newsletterFollow: ['newsletterFollow', 'followNewsletter', 'followChannel', 'newsletter_follow'],
  newsletterUnfollow: ['newsletterUnfollow', 'unfollowNewsletter', 'unfollowChannel'],
  fetchNewsletterMeta: ['newsletterMetadata', 'fetchNewsletterMeta', 'getNewsletterMeta', 'newsletterFetchMetadata'],
  pairingCodeRequest: ['requestPairingCode', 'requestPairing', 'pairingCode'],
}

/** Probe a socket for fork-renamed methods. Never throws. */
export function probeSocketCapabilities(sock: AnySock): SocketCapabilities {
  const has = (key: string) => typeof (sock as any)?.[key] === 'function'
  const hasAny = (keys: string[]) => keys.some((k) => has(k))
  return {
    provider: detectSocketProvider(sock),
    hasSendMessage: has('sendMessage'),
    hasGroupMetadata: has('groupMetadata'),
    hasNewsletterFollow: hasAny(METHOD_ALIASES.newsletterFollow),
    hasNewsletterUnfollow: hasAny(METHOD_ALIASES.newsletterUnfollow),
    hasFetchNewsletterMeta: hasAny(METHOD_ALIASES.fetchNewsletterMeta),
    hasPairingCodeRequest: hasAny(METHOD_ALIASES.pairingCodeRequest),
    hasSendPresenceUpdate: has('sendPresenceUpdate'),
    hasChatModify: has('chatModify'),
    hasUpdateProfile: has('updateProfileName') || has('updateProfileStatus') || has('updateProfilePicture'),
  }
}

/** Call the first existing method from a list of fork aliases. */
export async function callForkAlias(sock: AnySock, aliases: string[], ...args: any[]): Promise<any> {
  for (const name of aliases) {
    const fn = (sock as any)?.[name]
    if (typeof fn === 'function') return fn.apply(sock, args)
  }
  throw new Error(`[waplus] None of these methods exist on this socket: ${aliases.join(', ')}`)
}

/** Version-tolerant newsletter follow across all supported forks. */
export async function universalFollowNewsletter(sock: AnySock, jid: string): Promise<any> {
  assertCompatibleSocket(sock)
  return callForkAlias(sock, METHOD_ALIASES.newsletterFollow, jid)
}

/** Version-tolerant newsletter unfollow across all supported forks. */
export async function universalUnfollowNewsletter(sock: AnySock, jid: string): Promise<any> {
  assertCompatibleSocket(sock)
  return callForkAlias(sock, METHOD_ALIASES.newsletterUnfollow, jid)
}

/** Version-tolerant pairing-code request across all supported forks. */
export async function universalRequestPairingCode(sock: AnySock, phoneNumber: string): Promise<string> {
  assertCompatibleSocket(sock)
  const digits = String(phoneNumber ?? '').replace(/\D/g, '')
  if (!digits) throw new TypeError('[waplus] phoneNumber is required for pairing code')
  return callForkAlias(sock, METHOD_ALIASES.pairingCodeRequest, digits)
}
