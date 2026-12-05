import type { ScraperDescriptor } from './hub.js'

/**
 * Inventory derived from the supplied scraper.zip archive. These entries are
 * deliberately catalog-only: the archive had no source license/dependency
 * manifest, and several modules rely on unofficial services or challenge
 * workarounds. No code from those modules is executed or included in the npm
 * tarball. Register an independently reviewed adapter with createScraperHub().
 */
const supplied = [
  ['aio', 'video', 'All-in-one public video-link resolver', 'high', 'aio.js', 'Third-party resolver; verify rights and provider terms.'],
  ['dafont', 'search', 'Font catalog search', 'moderate', 'dafont.js', 'Site markup may change; respect the site terms.'],
  ['dailymotion', 'video', 'Dailymotion public link metadata and media resolver', 'high', 'dailymotion.js', 'Unofficial third-party download service.'],
  ['douyin', 'video', 'Douyin public video-link resolver', 'high', 'douyin.js', 'Unofficial third-party resolver.'],
  ['dramabox', 'search', 'DramaBox public catalog search', 'moderate', 'dramabox.js', 'Use only public catalog data.'],
  ['facebook', 'social', 'Facebook public-link metadata/download resolver', 'high', 'fbdown.js', 'Third-party resolver; only process content you may access.'],
  ['feelbetter', 'ai', 'Text assistant API adapter', 'unreviewed', 'feeb.js', 'Unverified third-party service and protocol.'],
  ['gemini', 'ai', 'Gemini web-client adapter', 'high', 'gemini.js', 'Unofficial web endpoint; not an official Google API client.'],
  ['gemini-vision', 'ai', 'Image-input assistant adapter', 'high', 'geminiVision.js', 'Unofficial adapter; verify provider terms and data handling.'],
  ['google-search', 'search', 'Public web-search/RSS results adapter', 'moderate', 'google.js', 'Respect robots, rate limits, and applicable terms.'],
  ['gpt5', 'ai', 'Chat-completions proxy adapter', 'unreviewed', 'gpt5.js', 'Uses a third-party service; not an OpenAI SDK.'],
  ['gpt52', 'ai', 'Anonymous/chat web-client adapter', 'high', 'gpt52.js', 'Contains challenge-token emulation; excluded pending review.'],
  ['gsmarena', 'search', 'Public device specification lookup', 'moderate', 'gsmarena.js', 'Requires gsmarena-api; confirm upstream license.'],
  ['image-upscale-hd', 'image', 'Image enhancement provider adapter', 'moderate', 'hd.js', 'Uploads input media to a third-party endpoint.'],
  ['video-enhance', 'video', 'Video enhancement provider adapter', 'moderate', 'hdvid.js', 'Uploads input media to a third-party endpoint.'],
  ['video-enhance-alt', 'video', 'Alternative video enhancement provider adapter', 'moderate', 'hdvid2.js', 'Uploads input media; inspect host and retention terms.'],
  ['hok-info', 'games', 'Honor of Kings public wiki lookup', 'low', 'hokinfo.js', 'Public-page extraction only.'],
  ['instagram', 'social', 'Instagram public-link metadata/resolver', 'high', 'ig.js', 'Third-party resolver; no private/login-walled access.'],
  ['image-to-image', 'image', 'Image-to-image generation adapter', 'moderate', 'img2img.js', 'Uploads an image to third-party hosts.'],
  ['imgdrop', 'image', 'Image upload adapter', 'high', 'imgdrop.js', 'Contains challenge-cookie handling; excluded pending review.'],
  ['image-upscale', 'image', 'Image upscaling adapter', 'moderate', 'imglarger.js', 'Uploads input media to a third-party endpoint.'],
  ['konachan', 'search', 'Public image board search', 'moderate', 'konachan.js', 'May return adult content; enforce application-side content policy.'],
  ['kusonime', 'search', 'Anime catalog search and episode listing', 'moderate', 'kusonime.js', 'Catalog/source availability and rights vary by region.'],
  ['likee', 'social', 'Likee public-link resolver', 'high', 'likee.js', 'Unofficial third-party resolver.'],
  ['logic-bell', 'ai', 'Logic Bell chat API adapter', 'unreviewed', 'logic-bell.js', 'Needs an API key; do not log credentials.'],
  ['random-image-score', 'utility', 'Random humorous name-based score with a themed GIF', 'low', 'lufemboy.js', 'The result is random and should not be presented as a real or objective assessment.'],
  ['media-convert', 'file', 'Media conversion and download helper', 'high', 'mconverter.js', 'Uploads input files; check terms, retention, and file-size limits.'],
  ['mediafire', 'file', 'Public MediaFire link metadata resolver', 'high', 'mediafire.js', 'Only resolve links the caller is authorized to access.'],
  ['pinterest', 'social', 'Pinterest public-link resolver', 'high', 'pindl.js', 'Third-party resolver; only process authorized public content.'],
  ['qwen3', 'ai', 'Qwen chat API adapter', 'unreviewed', 'qwen3.js', 'Uses a third-party service; not an official SDK.'],
  ['reddit', 'social', 'Reddit public media-link helper', 'high', 'reddit.js', 'Follow Reddit API and content terms; no private communities.'],
  ['rednote', 'social', 'RedNote public-link resolver', 'high', 'rednote.js', 'Unofficial third-party resolver.'],
  ['instagram-reels', 'social', 'Instagram Reels public-link resolver', 'high', 'reelsvideo.js', 'Third-party resolver; no private/login-walled access.'],
  ['remove-background', 'image', 'Background-removal service adapter', 'moderate', 'removebackground.js', 'Uploads input media to a third-party endpoint.'],
  ['seaart', 'image', 'Image generation/enhancement provider adapter', 'moderate', 'seaart.js', 'Uploads media; verify provider policy and data handling.'],
  ['sfile', 'file', 'Sfile public-link resolver', 'high', 'sfiledl.js', 'Only resolve links the caller is authorized to access.'],
  ['soundcloud-search', 'audio', 'SoundCloud public-track search', 'moderate', 'soundcloud.js', 'Use official APIs where available.'],
  ['soundcloud-download', 'audio', 'SoundCloud link conversion helper', 'high', 'soundclouddl.js', 'Conversion service; respect creator rights and provider terms.'],
  ['spotify', 'audio', 'Spotify public-track metadata/resolver', 'high', 'spotify.js', 'Do not redistribute or bypass access controls on copyrighted audio.'],
  ['temporary-mail', 'utility', 'Temporary mailbox API helper', 'high', 'tempmail.js', 'Privacy-sensitive; do not use for account abuse or verification bypass.'],
  ['terabox', 'file', 'Public TeraBox share-link resolver', 'high', 'terabox.js', 'Only resolve links the caller is authorized to access.'],
  ['tiktok', 'social', 'TikTok public-link metadata/resolver', 'high', 'tiktok.js', 'Third-party service; no private/login-walled access.'],
  ['tiktok-search', 'social', 'TikTok public search results adapter', 'high', 'tiktoksearch.js', 'Unofficial search endpoint; respect platform terms.'],
  ['topmedia', 'file', 'Topmedia file-link helper', 'unreviewed', 'topmedia.js', 'Protocol and service behavior need review.'],
  ['x-twitter', 'social', 'X public-link media resolver', 'high', 'twitter.js', 'Contains third-party services and token-shaped data.'],
  ['text-to-image', 'ai', 'Text-to-image generation adapter', 'moderate', 'txt2img.js', 'Review provider content rules and data handling.'],
  ['text-to-image-alt', 'ai', 'Alternative text-to-image adapter', 'moderate', 'txt2img2.js', 'Review provider content rules and data handling.'],
  ['unlimited-ai', 'ai', 'Chat assistant adapter', 'unreviewed', 'unlimitedai.js', 'Unofficial web endpoint and session behavior.'],
  ['image-upscaler', 'image', 'Image upscaling service adapter', 'moderate', 'upscaler.js', 'Uploads input media to a third-party endpoint.'],
  ['videy', 'video', 'Videy public-link/upload helper', 'high', 'videy.js', 'Review upload destination and acceptable-use policy.'],
  ['wallpaper-search', 'search', 'Wallpaper search results', 'moderate', 'wallpapersearch.js', 'Respect site terms and image licensing.'],
  ['wink', 'image', 'Wink media enhancement adapter', 'high', 'wink.js', 'Uploads media and manages service cookies; excluded pending review.'],
  ['wuthering-waves-character', 'games', 'Wuthering Waves public wiki character lookup', 'low', 'wwchar.js', 'Public-page extraction only.'],
  ['youtube', 'video', 'YouTube public link metadata/media resolver', 'high', 'youtube.js', 'Use official oEmbed/API for metadata; do not bypass access controls.'],
  ['youtube-alt', 'video', 'Alternative YouTube link resolver', 'high', 'yt.js', 'Third-party download service; rights and reliability vary.'],
  ['youtube-download', 'video', 'YouTube download helper', 'high', 'ytdl.js', 'Uses child_process; excluded from the published runtime.'],
] as const

export const suppliedScraperCatalog: readonly ScraperDescriptor[] = Object.freeze(supplied.map(
  ([id, category, description, risk, sourceFile, notes]) => Object.freeze({
    id,
    category,
    description,
    risk,
    available: false,
    sourceFile,
    notes,
  }),
))

/** Stable WaPlus scraper helpers available in the package without extra modules. */
export const builtInScraperCatalog: readonly ScraperDescriptor[] = Object.freeze([
  { id: 'open-graph', category: 'social', description: 'Open Graph link preview extraction', risk: 'low', available: true },
  { id: 'json', category: 'utility', description: 'Bounded JSON endpoint reader', risk: 'low', available: true },
  { id: 'article', category: 'search', description: 'Lightweight article text extraction', risk: 'low', available: true },
  { id: 'images', category: 'search', description: 'Image URL extraction from public pages', risk: 'low', available: true },
  { id: 'links', category: 'search', description: 'Outbound link extraction from public pages', risk: 'low', available: true },
  { id: 'youtube-oembed', category: 'video', description: 'YouTube oEmbed metadata (official public endpoint)', risk: 'low', available: true },
  { id: 'tiktok-oembed', category: 'social', description: 'TikTok oEmbed metadata (public endpoint)', risk: 'low', available: true },
  { id: 'github-user', category: 'search', description: 'Public GitHub user metadata', risk: 'low', available: true },
  { id: 'github-repo', category: 'search', description: 'Public GitHub repository metadata', risk: 'low', available: true },
  { id: 'npm-package', category: 'search', description: 'Public npm registry package metadata', risk: 'low', available: true },
])
