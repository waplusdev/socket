import {
  scrapeArticle,
  scrapeGitHubRepo,
  scrapeGitHubUser,
  scrapeImages,
  scrapeJson,
  scrapeLinks,
  scrapeNpm,
  scrapeOpenGraph,
  scrapeTikTok,
  scrapeYouTube,
} from './index.js'
import { builtInScraperCatalog, suppliedScraperCatalog } from './catalog.js'
import { createScraperHub, type ScraperContext, type ScraperHubOptions, type ScraperPlugin } from './hub.js'
import type { ScrapeOptions } from './index.js'

const asRecord = (input: unknown): Record<string, unknown> => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Scraper input must be an object')
  return input as Record<string, unknown>
}
const urlInput = (input: unknown, context: ScraperContext) => {
  const record = typeof input === 'string' ? { url: input } : asRecord(input)
  if (typeof record.url !== 'string') throw new TypeError('Scraper input requires a url string')
  return { url: record.url, options: { ...(record.options ?? {}), signal: context.signal } as ScrapeOptions }
}
const optionsInput = (record: Record<string, unknown>, context: ScraperContext) =>
  ({ ...(record.options ?? {}), signal: context.signal }) as ScrapeOptions

/** Create a hub preloaded with WaPlus public-metadata scrapers and the supplied integration catalog. */
export function createWaPlusScraperHub(options: ScraperHubOptions = {}) {
  const hub = createScraperHub(options)
  const builtins: ScraperPlugin[] = [
    { descriptor: builtInScraperCatalog[0], run: (input, context) => { const v = urlInput(input, context); return scrapeOpenGraph(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[1], run: (input, context) => { const v = urlInput(input, context); return scrapeJson(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[2], run: (input, context) => { const v = urlInput(input, context); return scrapeArticle(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[3], run: (input, context) => { const v = urlInput(input, context); return scrapeImages(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[4], run: (input, context) => { const v = urlInput(input, context); return scrapeLinks(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[5], run: (input, context) => { const v = urlInput(input, context); return scrapeYouTube(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[6], run: (input, context) => { const v = urlInput(input, context); return scrapeTikTok(v.url, v.options) } },
    { descriptor: builtInScraperCatalog[7], run: (input, context) => { const v = asRecord(input); return scrapeGitHubUser(String(v.username ?? ''), optionsInput(v, context)) } },
    { descriptor: builtInScraperCatalog[8], run: (input, context) => { const v = asRecord(input); return scrapeGitHubRepo(String(v.owner ?? ''), String(v.repo ?? ''), optionsInput(v, context)) } },
    { descriptor: builtInScraperCatalog[9], run: (input, context) => { const v = asRecord(input); return scrapeNpm(String(v.name ?? ''), optionsInput(v, context)) } },
  ]
  for (const plugin of builtins) hub.register(plugin)
  for (const descriptor of suppliedScraperCatalog) {
    hub.register({ descriptor, run: async () => undefined })
  }
  return hub
}
