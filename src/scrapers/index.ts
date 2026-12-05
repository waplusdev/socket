/**
 * waplus — Scrapers 0.3.0
 * ─────────────────────────────────────────────
 * Dependency-free web scrapers for WhatsApp bots.
 * Open Graph + article extraction + platform resolvers
 * (YouTube / TikTok / Instagram / X / GitHub / npm)
 * + WhatsApp-ready preview cards.
 *
 * Requests are bounded and restricted to public HTTP(S) destinations.
 * No puppeteer/cheerio/jsdom dependency is required.
 */

import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'

export interface ScrapeOptions {
  timeoutMs?: number
  maxBytes?: number
  headers?: Record<string, string>
  signal?: AbortSignal
  maxRedirects?: number
}

export interface LinkPreview {
  url: string
  title?: string
  description?: string
  image?: string
  siteName?: string
  author?: string
  type?: string
  publishedTime?: string
  favicon?: string
}

export interface Article {
  url: string
  title?: string
  author?: string
  description?: string
  image?: string
  publishedTime?: string
  siteName?: string
  paragraphs: string[]
  text: string
}

export interface YouTubeMeta {
  url: string
  videoId: string | null
  title?: string
  author?: string
  thumbnail?: string
  embedUrl?: string
}

export interface TikTokMeta {
  url: string
  videoId: string | null
  title?: string
  author?: string
  thumbnail?: string
  embedUrl?: string
  /** @deprecated Always empty in 0.30; WaPlus does not generate watermark-removal URLs. */
  noWatermarkCandidates: string[]
}

export interface SocialPost {
  platform: 'instagram' | 'x' | 'tiktok' | 'youtube' | 'unknown'
  url: string
  id: string | null
  title?: string
  author?: string
  thumbnail?: string
}

export interface GitHubUser {
  login: string
  name?: string
  bio?: string
  followers?: number
  following?: number
  public_repos?: number
  avatar_url?: string
  html_url?: string
  [key: string]: unknown
}

export interface GitHubRepo {
  full_name: string
  description?: string
  stargazers_count?: number
  forks_count?: number
  language?: string
  html_url?: string
  [key: string]: unknown
}

export interface NpmMeta {
  name: string
  version: string
  description?: string
  homepage?: string
  license?: string
  [key: string]: unknown
}

// ── internals ──────────────────────────────────

const isPrivateIpv4 = (ip: string) => {
  const parts = ip.split('.').map(Number)
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true
  const [a, b, c] = parts
  return a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 0 || b === 168)) ||
    (a === 192 && b === 88 && c === 99) ||
    (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) ||
    (a === 203 && b === 0 && c === 113)
}

const isPrivateIp = (ip: string) => {
  const version = isIP(ip)
  if (version === 4) return isPrivateIpv4(ip)
  if (version !== 6) return true
  const normalized = ip.toLowerCase().split('%')[0]
  if (normalized.startsWith('::ffff:') || normalized === '::' || normalized === '::1') return true
  const first = Number.parseInt(normalized.split(':')[0] || '0', 16)
  // Permit only globally-routable unicast (2000::/3), excluding documentation space.
  return first < 0x2000 || first > 0x3fff || normalized.startsWith('2001:db8:')
}

/** Reject local, private, reserved, credential-bearing, and non-HTTP targets. */
export async function validateScrapeUrl(input: string | URL): Promise<URL> {
  const url = input instanceof URL ? new URL(input.toString()) : new URL(input)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new TypeError('Only http(s) URLs can be scraped')
  if (url.username || url.password) throw new TypeError('Scrape URLs must not contain embedded credentials')
  const host = url.hostname.replace(/^\[|\]$/g, '').toLowerCase().replace(/\.$/, '')
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new TypeError('Local and private network destinations are not allowed')
  }
  if (isIP(host)) {
    if (isPrivateIp(host)) throw new TypeError('Private or reserved IP destinations are not allowed')
  } else {
    const records = await lookup(host, { all: true, verbatim: true })
    if (!records.length || records.some((record) => isPrivateIp(record.address))) {
      throw new TypeError('Host resolves to a private or reserved IP address')
    }
  }
  return url
}

const abortable = <T>(work: Promise<T>, signal: AbortSignal): Promise<T> => new Promise((resolve, reject) => {
  let settled = false
  const cleanup = () => signal.removeEventListener('abort', onAbort)
  const onAbort = () => {
    if (settled) return
    settled = true
    cleanup()
    reject(signal.reason ?? new Error('Scraper request aborted'))
  }
  if (signal.aborted) {
    onAbort()
    return
  }
  signal.addEventListener('abort', onAbort, { once: true })
  work.then((value) => {
    if (settled) return
    settled = true
    cleanup()
    resolve(value)
  }, (error) => {
    if (settled) return
    settled = true
    cleanup()
    reject(error)
  })
})

const decode = (value: string) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')

const meta = (html: string, key: string): string | undefined => {
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']*)["'][^>]*>|<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${key}["'][^>]*>`,
    'i',
  )
  const match = html.match(pattern)
  return match ? decode(match[1] || match[2]) : undefined
}

const stripTags = (html: string) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim()

async function fetchText(
  url: string,
  options: ScrapeOptions,
): Promise<{ response: Response; text: string }> {
  const controller = new AbortController()
  const relayAbort = () => controller.abort(options.signal?.reason)
  if (options.signal?.aborted) relayAbort()
  else options.signal?.addEventListener('abort', relayAbort, { once: true })
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 12_000)
  try {
    let current = url
    const credentialOrigin = new URL(url).origin
    const maxRedirects = Math.max(0, Math.min(10, options.maxRedirects ?? 5))
    let response: Response | undefined
    for (let redirects = 0; redirects <= maxRedirects; redirects++) {
      const safeUrl = await abortable(validateScrapeUrl(current), controller.signal)
      const headers: Record<string, string> = {
        'user-agent': 'waplus/0.30 (+https://github.com/musteqeem/waplus)',
        accept: 'text/html,application/json;q=0.9,*/*;q=0.1',
        ...options.headers,
      }
      if (safeUrl.origin !== credentialOrigin) {
        for (const name of Object.keys(headers)) {
          if (['authorization', 'cookie', 'proxy-authorization'].includes(name.toLowerCase())) delete headers[name]
        }
      }
      response = await fetch(safeUrl, { headers, signal: controller.signal, redirect: 'manual' })
      if (![301, 302, 303, 307, 308].includes(response.status)) break
      const location = response.headers.get('location')
      if (!location) break
      if (redirects === maxRedirects) throw new Error('Scraped response exceeded redirect limit')
      const next = new URL(location, safeUrl)
      current = next.toString()
      await response.body?.cancel().catch(() => undefined)
    }
    if (!response) throw new Error('Scrape failed before receiving a response')
    if (!response.ok) throw new Error(`Scrape failed with ${response.status} for ${current}`)
    const limit = Math.max(1, options.maxBytes ?? 2 * 1024 * 1024)
    const chunks: Buffer[] = []
    let total = 0
    if (response.body) {
      const reader = response.body.getReader()
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          total += value.byteLength
          if (total > limit) {
            await reader.cancel().catch(() => undefined)
            throw new Error('Scraped response exceeds byte limit')
          }
          chunks.push(Buffer.from(value))
        }
      } finally {
        reader.releaseLock()
      }
    }
    const text = Buffer.concat(chunks).toString('utf8')
    return { response, text }
  } finally {
    clearTimeout(timer)
    options.signal?.removeEventListener('abort', relayAbort)
  }
}

// ── core (0.1.x compatible) ────────────────────

/** Extract Open Graph / meta preview for any public URL. */
export async function scrapeOpenGraph(url: string, options: ScrapeOptions = {}): Promise<LinkPreview> {
  const parsed = new URL(url)
  const { text } = await fetchText(parsed.toString(), options)
  const title = meta(text, 'og:title') || text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim()
  return {
    url: parsed.toString(),
    title: title ? decode(title) : undefined,
    description: meta(text, 'og:description') || meta(text, 'description'),
    image: meta(text, 'og:image'),
    siteName: meta(text, 'og:site_name') || parsed.hostname,
    author: meta(text, 'author') || meta(text, 'article:author'),
    type: meta(text, 'og:type'),
    publishedTime: meta(text, 'article:published_time'),
    favicon: new URL('/favicon.ico', parsed).toString(),
  }
}

/** De-duplicated http(s) URLs inside free text. */
export function extractUrls(text: string): string[] {
  return [...new Set(text.match(/https?:\/\/[^\s<>"']+/gi) || [])]
}

/** GET a JSON endpoint with timeout + byte cap. Throws if not JSON. */
export async function scrapeJson<T = unknown>(url: string, options: ScrapeOptions = {}): Promise<T> {
  const { response, text } = await fetchText(url, options)
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('json')) throw new Error('Response is not JSON')
  return JSON.parse(text) as T
}

// ── 0.2.0 additions ────────────────────────────

/** All meta tags on a page as a flat object (great for debugging embeds). */
export async function scrapeMetaTags(url: string, options: ScrapeOptions = {}): Promise<Record<string, string>> {
  const { text } = await fetchText(url, options)
  const out: Record<string, string> = {}
  const re = /<meta[^>]+(?:property|name)=["']([^"']+)["'][^>]+content=["']([^"']*)["'][^>]*>|<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']([^"']+)["'][^>]*>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    const key = m[1] || m[4]
    const val = m[2] || m[3]
    if (key && val && !(key in out)) out[key] = decode(val)
  }
  const title = text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim()
  if (title) out['title'] = decode(title)
  return out
}

/** Readable article: title + clean paragraphs (no heavy readability dep). */
export async function scrapeArticle(url: string, options: ScrapeOptions = {}): Promise<Article> {
  const preview = await scrapeOpenGraph(url, options)
  const { text: html } = await fetchText(url, options)
  const articleHtml =
    html.match(/<article[\s\S]*?>([\s\S]*?)<\/article>/i)?.[1] ||
    html.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i)?.[1] ||
    html
  const rawParas = [...articleHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]).trim())
    .filter((p) => p.length > 40)
    .slice(0, 30)
  return {
    url: preview.url,
    title: preview.title,
    author: preview.author,
    description: preview.description,
    image: preview.image,
    publishedTime: preview.publishedTime,
    siteName: preview.siteName,
    paragraphs: rawParas,
    text: rawParas.join('\n\n'),
  }
}

/** Every absolute image URL found in the HTML (og:image first). */
export async function scrapeImages(url: string, options: ScrapeOptions = {}): Promise<string[]> {
  const parsed = new URL(url)
  const { text } = await fetchText(parsed.toString(), options)
  const found: string[] = []
  const og = meta(text, 'og:image')
  if (og) found.push(og)
  for (const m of text.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
    try {
      found.push(new URL(m[1], parsed).toString())
    } catch {
      /* skip relative junk */
    }
  }
  return [...new Set(found)].slice(0, 50)
}

/** Every absolute outbound link on the page. */
export async function scrapeLinks(url: string, options: ScrapeOptions = {}): Promise<string[]> {
  const parsed = new URL(url)
  const { text } = await fetchText(parsed.toString(), options)
  const out: string[] = []
  for (const m of text.matchAll(/<a[^>]+href=["'](https?:\/\/[^"']+)["']/gi)) out.push(m[1])
  return [...new Set(out)].slice(0, 200)
}

/** Follow redirects and return the final URL (for short links like bit.ly). */
export async function resolveShortUrl(url: string, options: ScrapeOptions = {}): Promise<string> {
  const controller = new AbortController()
  const relayAbort = () => controller.abort(options.signal?.reason)
  if (options.signal?.aborted) relayAbort()
  else options.signal?.addEventListener('abort', relayAbort, { once: true })
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 12_000)
  try {
    let current = url
    const maxRedirects = Math.max(0, Math.min(10, options.maxRedirects ?? 5))
    for (let redirects = 0; redirects <= maxRedirects; redirects++) {
      const safeUrl = await abortable(validateScrapeUrl(current), controller.signal)
      const res = await fetch(safeUrl, { method: 'HEAD', redirect: 'manual', signal: controller.signal })
      const location = res.headers.get('location')
      if (![301, 302, 303, 307, 308].includes(res.status) || !location) return safeUrl.toString()
      await res.body?.cancel().catch(() => undefined)
      if (redirects === maxRedirects) throw new Error('Short URL exceeded redirect limit')
      current = new URL(location, safeUrl).toString()
    }
    return current
  } catch (error) {
    throw error
  } finally {
    clearTimeout(timer)
    options.signal?.removeEventListener('abort', relayAbort)
  }
}

// ── platform resolvers ─────────────────────────

export function detectPlatform(url: string): SocialPost['platform'] {
  const h = new URL(url).hostname.toLowerCase().replace(/^www\./, '')
  const isHost = (domain: string) => h === domain || h.endsWith(`.${domain}`)
  if (isHost('youtube.com') || h === 'youtu.be') return 'youtube'
  if (isHost('tiktok.com')) return 'tiktok'
  if (isHost('instagram.com')) return 'instagram'
  if (isHost('twitter.com') || isHost('x.com')) return 'x'
  return 'unknown'
}

function youtubeId(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1).split(/[?/]/)[0] || null
    return u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop() || null
  } catch {
    return null
  }
}

/** YouTube via official oEmbed (no API key). Falls back to OG scrape. */
export async function scrapeYouTube(url: string, options: ScrapeOptions = {}): Promise<YouTubeMeta> {
  const id = youtubeId(url)
  try {
    const data = await scrapeJson<{ title?: string; author_name?: string; thumbnail_url?: string }>(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
      options,
    )
    return {
      url,
      videoId: id,
      title: data.title,
      author: data.author_name,
      thumbnail: data.thumbnail_url,
      embedUrl: id ? `https://www.youtube.com/embed/${id}` : undefined,
    }
  } catch {
    const og = await scrapeOpenGraph(url, options).catch(() => undefined)
    return {
      url,
      videoId: id,
      title: og?.title,
      author: og?.author ?? og?.siteName,
      thumbnail: og?.image,
      embedUrl: id ? `https://www.youtube.com/embed/${id}` : undefined,
    }
  }
}

/** TikTok public metadata via oEmbed; does not generate media download URLs. */
export async function scrapeTikTok(url: string, options: ScrapeOptions = {}): Promise<TikTokMeta> {
  const match = url.match(/\/video\/(\d+)/)
  const videoId = match?.[1] || null
  let title: string | undefined
  let author: string | undefined
  let thumbnail: string | undefined
  try {
    const data = await scrapeJson<{ title?: string; author_name?: string; thumbnail_url?: string }>(
      `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`,
      options,
    )
    title = data.title
    author = data.author_name
    thumbnail = data.thumbnail_url
  } catch {
    const og = await scrapeOpenGraph(url, options).catch(() => undefined)
    title = og?.title
    author = og?.siteName
    thumbnail = og?.image
  }
  return {
    url,
    videoId,
    title,
    author,
    thumbnail,
    embedUrl: videoId ? `https://www.tiktok.com/embed/v2/${videoId}` : undefined,
    noWatermarkCandidates: [],
  }
}

/** Instagram / X posts via Open Graph (login-walled pages degrade gracefully). */
export async function scrapeSocialPost(url: string, options: ScrapeOptions = {}): Promise<SocialPost> {
  const platform = detectPlatform(url)
  const og = await scrapeOpenGraph(url, options).catch(() => ({ url }) as LinkPreview)
  const id =
    url.match(/\/(p|reel|reels|tv|status|x\/status)\/([^/?#]+)/)?.[2] ||
    url.match(/\/video\/(\d+)/)?.[1] ||
    youtubeId(url)
  return { platform, url, id: id || null, title: og.title, author: og.author ?? og.siteName, thumbnail: og.image }
}

/** GitHub user via public API (no token). */
export async function scrapeGitHubUser(username: string, options: ScrapeOptions = {}): Promise<GitHubUser> {
  return scrapeJson<GitHubUser>(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    ...options,
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'waplus/0.2', ...options.headers },
  })
}

/** GitHub repo via public API (no token). */
export async function scrapeGitHubRepo(owner: string, repo: string, options: ScrapeOptions = {}): Promise<GitHubRepo> {
  return scrapeJson<GitHubRepo>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    { ...options, headers: { accept: 'application/vnd.github+json', 'user-agent': 'waplus/0.2', ...options.headers } },
  )
}

/** npm package metadata via registry. */
export async function scrapeNpm(pkg: string, options: ScrapeOptions = {}): Promise<NpmMeta> {
  const data = await scrapeJson<any>(`https://registry.npmjs.org/${encodeURIComponent(pkg)}/latest`, options)
  return {
    name: data.name,
    version: data.version,
    description: data.description,
    homepage: data.homepage,
    license: data.license,
    ...data,
  }
}

// ── WhatsApp formatting ───────────────────────

/** Turn any LinkPreview into a pretty WhatsApp card (bold title + fields). */
export function previewCard(preview: LinkPreview, opts: { showFavicon?: boolean } = {}): string {
  const lines: string[] = []
  if (preview.title) lines.push(`*${preview.title}*`, '')
  if (preview.description) lines.push(preview.description.length > 300 ? preview.description.slice(0, 297) + '…' : preview.description, '')
  if (preview.siteName) lines.push(`🌐 ${preview.siteName}`)
  if (preview.author) lines.push(`✍️ ${preview.author}`)
  if (preview.publishedTime) lines.push(`🗓️ ${preview.publishedTime.slice(0, 10)}`)
  lines.push(`🔗 ${preview.url}`)
  if (opts.showFavicon && preview.favicon) lines.push(`🖼️ ${preview.favicon}`)
  return lines.join('\n').trim()
}

/** One-liner: scrape a URL and return a WhatsApp-ready card. Never throws empty. */
export async function scrapePreviewCard(url: string, options: ScrapeOptions = {}): Promise<string> {
  try {
    return previewCard(await scrapeOpenGraph(url, options))
  } catch (e) {
    return `🔗 ${url}\n_(preview unavailable: ${(e as Error).message})_`
  }
}
