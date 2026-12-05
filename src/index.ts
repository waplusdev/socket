/**
 * waplus 0.3.0
 * ─────────────────────────────────────────────────────────────
 * The premium developer experience layer for WhatsApp bots.
 * Built on Baileys. Designed so you almost never touch
 * raw Baileys APIs again.
 *
 * Author: XADON
 * ─────────────────────────────────────────────────────────────
 */

// JID & Phone
export {
  cleanPhone,
  normalizePhone,
  toUserJid,
  toGroupJid,
  isUserJid,
  isGroupJid,
  isNewsletterJid,
  isStatusJid,
  jidToNumber,
  isSameUser,
  formatPhone,
  toMentions,
  Jid,
} from './jid/index.js'

// Message helpers
export {
  getText,
  getSender,
  getChatJid,
  isGroupMessage,
  getMessageType,
  getQuoted,
  getQuotedText,
  getMentions,
  isBotMentioned,
  isReplyTo,
  reply,
  react,
  unreact,
  send,
  mention,
  mentionAll,
  sendImage,
  sendVideo,
  sendAudio,
  sendVoiceNote,
  sendDocument,
  broadcast,
  forwardMany,
  markRead,
  pinMessage,
  starMessage,
  editMessage,
  deleteMessage,
  forward,
  hasMedia,
  isImage,
  isVideo,
  isAudio,
  isSticker,
  isDocument,
  isPoll,
} from './message/index.js'

// Media
export {
  downloadMedia,
  downloadToFile,
  downloadContent,
  fetchMediaBuffer,
  getMediaSize,
  isViewOnce,
  getExtension,
  getMimetype,
  getCaption,
} from './media/index.js'

// Stickers
export {
  sendSticker,
  sendStickerFromUrl,
  replySticker,
  validateStickerBuffer,
  stickerAttribution,
} from './sticker/index.js'
export type { StickerMeta } from './sticker/index.js'

// Human-like behavior
export {
  sleep,
  randomInt,
  humanDelay,
  simulateTyping,
  simulateRecording,
  humanRead,
  humanReply,
  goOnline,
  goOffline,
  typingDurationFor,
  createRateLimiter,
  jitter,
} from './human/index.js'

// Command system
export { parseCommand, createRouter } from './command/index.js'
export type { ParsedCommand, CommandHandler, CommandOptions, CommandMeta } from './command/index.js'

// Guards & access control
export { ownerOnly, cooldown, groupOnly, privateOnly, minArgs, composeGuards, asMiddleware } from './guards/index.js'
export type { GuardResult } from './guards/index.js'

// Group helpers (full moderation toolkit)
export {
  getGroupMeta,
  isGroupAdmin,
  isBotAdmin,
  getGroupAdmins,
  getParticipantCount,
  isSenderAdmin,
  kickMembers,
  addMembers,
  promoteAdmins,
  demoteAdmins,
  updateSubject,
  updateDescription,
  updateGroupSetting,
  leaveGroup,
  getInviteCode,
  getInviteLink,
  revokeInvite,
  joinWithInvite,
  approveJoinRequest,
  getJoinRequests,
  groupInfoCard,
} from './group/index.js'

// Channels / newsletters
export {
  followNewsletter,
  unfollowNewsletter,
  fetchNewsletterMeta,
  sendToChannel,
  muteNewsletter,
  unmuteNewsletter,
} from './newsletter/index.js'

// Status / stories
export { sendStatusText, sendStatusImage, sendStatusVideo, isStatusMessage, STATUS_JID } from './status/index.js'

// Contacts
export { buildVCard, sendContact, sendContacts, getDisplayName, checkOnWhatsApp } from './contact/index.js'

// Locations
export { sendLocation, sendLiveLocation } from './location/index.js'

// Privacy
export { blockUser, unblockUser, getBlocklist } from './privacy/index.js'

// Message store
export { MessageStore } from './store/index.js'
export type { StoreOptions } from './store/index.js'

// Message pipeline
export { createPipeline } from './pipeline/index.js'
export type { MessageContext, MessageMiddleware } from './pipeline/index.js'

// Polls
export { sendPoll, replyPoll } from './poll/index.js'
export type { PollOptions } from './poll/index.js'

// Session helpers
export { ensureAuthDir, backupAuthDir, getBotNumber, getBotJid } from './session/index.js'

// Auth / pairing
export { requestPairingCode, formatPairingCode, printQrHint } from './auth/index.js'

// Text formatting
export {
  bold,
  italic,
  strike,
  mono,
  codeBlock,
  quote,
  card,
  numberedList,
  bulletList,
  progressBar,
  mentionTag,
  header,
  divider,
  table,
  menu,
  escape,
  excerpt,
  smallCaps,
} from './text/index.js'

// API clients
export { ApiError, request, createApiClient } from './api/index.js'
export type { ApiRequestOptions, ApiClientOptions } from './api/index.js'

// URL downloaders
export { downloadUrl, downloadUrlToFile, extensionFromContentType } from './downloader/index.js'
export type { DownloadOptions, DownloadResult } from './downloader/index.js'

// Link scrapers (0.2.0 supercharged)
export {
  scrapeOpenGraph,
  scrapeJson,
  extractUrls,
  scrapeMetaTags,
  scrapeArticle,
  scrapeImages,
  scrapeLinks,
  resolveShortUrl,
  detectPlatform,
  scrapeYouTube,
  scrapeTikTok,
  scrapeSocialPost,
  scrapeGitHubUser,
  scrapeGitHubRepo,
  scrapeNpm,
  previewCard,
  scrapePreviewCard,
  validateScrapeUrl,
} from './scrapers/index.js'
export type {
  ScrapeOptions,
  LinkPreview,
  Article,
  YouTubeMeta,
  TikTokMeta,
  SocialPost,
  GitHubUser,
  GitHubRepo,
  NpmMeta,
} from './scrapers/index.js'

// Scraper hub — typed optional-provider lifecycle and supplied-source inventory
export { createScraperHub, ScraperHubError } from './scrapers/hub.js'
export type {
  ScraperCategory,
  ScraperRisk,
  ScraperDescriptor,
  ScraperContext,
  ScraperLifecycleEvent,
  ScraperPlugin,
  ScraperHubOptions,
  ScraperRunOptions,
  ScraperOutcome,
} from './scrapers/hub.js'
export { createWaPlusScraperHub } from './scrapers/wa-hub.js'
export { builtInScraperCatalog, suppliedScraperCatalog } from './scrapers/catalog.js'

// Cache
export { LruCache } from './cache/index.js'
export type { CacheOptions } from './cache/index.js'

// Logger
export { createLogger } from './logger/index.js'
export type { Logger, LogLevel } from './logger/index.js'

// Infrastructure
export { TypedEventBus } from './events/index.js'
export { DeliveryQueue } from './queue/index.js'
export type { EventMap } from './events/index.js'
export type { QueueOptions } from './queue/index.js'

// Connection helpers
export { shouldReconnect, getDisconnectReason, waitForOpen, isMeaningfulMessage } from './connection/index.js'

// General utils
export {
  formatNaira,
  formatUSD,
  pick,
  shuffle,
  chunk,
  retry,
  clamp,
  uid,
  truncate,
  timeAgo,
  formatDate,
  parseDuration,
  formatDuration,
  capitalize,
  hashString,
} from './utils/index.js'

// Multi-provider Baileys compatibility (@whiskeysockets / @musteqeem / plogme / xadon)
export {
  SUPPORTED_SOCKET_PACKAGES,
  detectSocketProvider,
  isCompatibleSocket,
  assertCompatibleSocket,
  resolveBaileysImport,
  probeSocketCapabilities,
  callForkAlias,
  universalFollowNewsletter,
  universalUnfollowNewsletter,
  universalRequestPairingCode,
} from './providers/index.js'
export type { SocketProviderId, SocketPackageName, AnySock as AnySocket, DetectedProvider, SocketCapabilities, ResolvedBaileys } from './providers/index.js'

// Premium toolkit (anti-delete, anti-link, greetings, scheduler, bulk, chatbot, polls)
export {
  buildAntiDeleteNotice,
  watchAntiDelete,
  inspectViewOnce,
  viewOnceNotice,
  extractSuspiciousLinks,
  isForbiddenLink,
  antiLinkWarning,
  renderGreeting,
  watchGroupGreetings,
  watchAutoRead,
  watchAutoReact,
  setDisappearingMessages,
  asEphemeral,
  createScheduler,
  bulkSend,
  createChatBot,
  tallyPollUpdates,
  formatPollTally,
} from './premium/index.js'
export type { AntiDeleteOptions, ViewOnceReport, AntiLinkOptions, GroupGreetingOptions, AutoReadOptions, EphemeralDuration, ScheduledJob, Scheduler, BulkSendOptions, BulkSendResult, ChatBotRule, PollTally } from './premium/index.js'

// Calls, profile, chat-ops, vault, webhooks, health, smart layer
export {
  parseCallEvent,
  watchCalls,
  fetchProfile,
  setProfileName,
  setBio,
  archiveChat,
  muteChat,
  unmuteChat,
  pinChat,
  markChatUnread,
  getAvatarUrl,
  setPresence,
  backupAuthEncrypted,
  restoreAuthEncrypted,
  attachWebhook,
  createHealthMonitor,
  attachAIBridge,
  attachTranslator,
  prettyPairingCode,
  loginHint,
} from './extra/index.js'
export type { CallEvent, IncomingCall, CallGuardOptions, ProfileInfo, VaultBackupResult, WebhookOptions, HealthOptions, HealthMonitor, AIBridgeOptions, TranslateOptions } from './extra/index.js'

// Premium animations (10 + bonus)
export {
  ANIMATIONS,
  playAnimation,
  playNamed,
  loadingBarFrames,
  typingDotsFrames,
  rocketFrames,
  diceFrames,
  spinnerFrames,
  waveFrames,
  matrixFrames,
  countdownFrames,
  heartFrames,
  fireworksFrames,
  coinFlipFrames,
  slotsFrames,
  animLoading,
  animTyping,
  animRocket,
  animDice,
  animSpinner,
  animWave,
  animMatrix,
  animCountdown,
  animHeart,
  animFireworks,
} from './anim/index.js'
export type { PlayOptions, AnimationName } from './anim/index.js'

// Games, fun & automod
export {
  rollDice,
  flipCoin,
  playRps,
  rpsMessage,
  randomTrivia,
  formatTrivia,
  checkTriviaAnswer,
  startGuessGame,
  guessNumber,
  createLeaderboard,
  randomQuote,
  randomJoke,
  randomFact,
  eightBall,
  checkMessage,
  addWarning,
  resetWarnings,
  automodNotice,
} from './games/index.js'
export type { RpsChoice, TriviaQuestion, GuessGame, AutoModOptions, AutoModVerdict } from './games/index.js'

// waplus as an API (zero-dependency HTTP server + route table)
export { buildRouteTable, createWaPlusServer } from './server/index.js'
export type { ApiServerOptions, RouteContext } from './server/index.js'

// Types
export type { Jid as JidType, PhoneNumber, NormalizedPhone, ReplyOptions, SendOptions, StickerOptions, HumanOptions } from './types/index.js'
