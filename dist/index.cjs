"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target3, all) => {
  for (var name in all)
    __defProp(target3, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target3) => (target3 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target3, "default", { value: mod, enumerable: true }) : target3,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ANIMATIONS: () => ANIMATIONS,
  ApiError: () => ApiError,
  DeliveryQueue: () => DeliveryQueue,
  Jid: () => Jid,
  LruCache: () => LruCache,
  MessageStore: () => MessageStore,
  STATUS_JID: () => STATUS_JID2,
  SUPPORTED_SOCKET_PACKAGES: () => SUPPORTED_SOCKET_PACKAGES,
  ScraperHubError: () => ScraperHubError,
  TypedEventBus: () => TypedEventBus,
  addMembers: () => addMembers,
  addWarning: () => addWarning,
  animCountdown: () => animCountdown,
  animDice: () => animDice,
  animFireworks: () => animFireworks,
  animHeart: () => animHeart,
  animLoading: () => animLoading,
  animMatrix: () => animMatrix,
  animRocket: () => animRocket,
  animSpinner: () => animSpinner,
  animTyping: () => animTyping,
  animWave: () => animWave,
  antiLinkWarning: () => antiLinkWarning,
  approveJoinRequest: () => approveJoinRequest,
  archiveChat: () => archiveChat,
  asEphemeral: () => asEphemeral,
  asMiddleware: () => asMiddleware,
  assertCompatibleSocket: () => assertCompatibleSocket,
  attachAIBridge: () => attachAIBridge,
  attachTranslator: () => attachTranslator,
  attachWebhook: () => attachWebhook,
  automodNotice: () => automodNotice,
  backupAuthDir: () => backupAuthDir,
  backupAuthEncrypted: () => backupAuthEncrypted,
  blockUser: () => blockUser,
  bold: () => bold,
  broadcast: () => broadcast,
  buildAntiDeleteNotice: () => buildAntiDeleteNotice,
  buildRouteTable: () => buildRouteTable,
  buildVCard: () => buildVCard,
  builtInScraperCatalog: () => builtInScraperCatalog,
  bulkSend: () => bulkSend,
  bulletList: () => bulletList,
  callForkAlias: () => callForkAlias,
  capitalize: () => capitalize,
  card: () => card,
  checkMessage: () => checkMessage,
  checkOnWhatsApp: () => checkOnWhatsApp,
  checkTriviaAnswer: () => checkTriviaAnswer,
  chunk: () => chunk,
  clamp: () => clamp,
  cleanPhone: () => cleanPhone,
  codeBlock: () => codeBlock,
  coinFlipFrames: () => coinFlipFrames,
  composeGuards: () => composeGuards,
  cooldown: () => cooldown,
  countdownFrames: () => countdownFrames,
  createApiClient: () => createApiClient,
  createChatBot: () => createChatBot,
  createHealthMonitor: () => createHealthMonitor,
  createLeaderboard: () => createLeaderboard,
  createLogger: () => createLogger,
  createPipeline: () => createPipeline,
  createRateLimiter: () => createRateLimiter,
  createRouter: () => createRouter,
  createScheduler: () => createScheduler,
  createScraperHub: () => createScraperHub,
  createWaPlusScraperHub: () => createWaPlusScraperHub,
  createWaPlusServer: () => createWaPlusServer,
  deleteMessage: () => deleteMessage,
  demoteAdmins: () => demoteAdmins,
  detectPlatform: () => detectPlatform,
  detectSocketProvider: () => detectSocketProvider,
  diceFrames: () => diceFrames,
  divider: () => divider,
  downloadContent: () => downloadContent,
  downloadMedia: () => downloadMedia,
  downloadToFile: () => downloadToFile,
  downloadUrl: () => downloadUrl,
  downloadUrlToFile: () => downloadUrlToFile,
  editMessage: () => editMessage,
  eightBall: () => eightBall,
  ensureAuthDir: () => ensureAuthDir,
  escape: () => escape,
  excerpt: () => excerpt,
  extensionFromContentType: () => extensionFromContentType,
  extractSuspiciousLinks: () => extractSuspiciousLinks,
  extractUrls: () => extractUrls,
  fetchMediaBuffer: () => fetchMediaBuffer,
  fetchNewsletterMeta: () => fetchNewsletterMeta,
  fetchProfile: () => fetchProfile,
  fireworksFrames: () => fireworksFrames,
  flipCoin: () => flipCoin,
  followNewsletter: () => followNewsletter,
  formatDate: () => formatDate,
  formatDuration: () => formatDuration,
  formatNaira: () => formatNaira,
  formatPairingCode: () => formatPairingCode,
  formatPhone: () => formatPhone,
  formatPollTally: () => formatPollTally,
  formatTrivia: () => formatTrivia,
  formatUSD: () => formatUSD,
  forward: () => forward,
  forwardMany: () => forwardMany,
  getAvatarUrl: () => getAvatarUrl,
  getBlocklist: () => getBlocklist,
  getBotJid: () => getBotJid,
  getBotNumber: () => getBotNumber,
  getCaption: () => getCaption,
  getChatJid: () => getChatJid,
  getDisconnectReason: () => getDisconnectReason,
  getDisplayName: () => getDisplayName,
  getExtension: () => getExtension,
  getGroupAdmins: () => getGroupAdmins,
  getGroupMeta: () => getGroupMeta,
  getInviteCode: () => getInviteCode,
  getInviteLink: () => getInviteLink,
  getJoinRequests: () => getJoinRequests,
  getMediaSize: () => getMediaSize,
  getMentions: () => getMentions,
  getMessageType: () => getMessageType,
  getMimetype: () => getMimetype,
  getParticipantCount: () => getParticipantCount,
  getQuoted: () => getQuoted,
  getQuotedText: () => getQuotedText,
  getSender: () => getSender,
  getText: () => getText,
  goOffline: () => goOffline,
  goOnline: () => goOnline,
  groupInfoCard: () => groupInfoCard,
  groupOnly: () => groupOnly,
  guessNumber: () => guessNumber,
  hasMedia: () => hasMedia,
  hashString: () => hashString,
  header: () => header,
  heartFrames: () => heartFrames,
  humanDelay: () => humanDelay,
  humanRead: () => humanRead,
  humanReply: () => humanReply,
  inspectViewOnce: () => inspectViewOnce,
  isAudio: () => isAudio,
  isBotAdmin: () => isBotAdmin,
  isBotMentioned: () => isBotMentioned,
  isCompatibleSocket: () => isCompatibleSocket,
  isDocument: () => isDocument,
  isForbiddenLink: () => isForbiddenLink,
  isGroupAdmin: () => isGroupAdmin,
  isGroupJid: () => isGroupJid,
  isGroupMessage: () => isGroupMessage,
  isImage: () => isImage,
  isMeaningfulMessage: () => isMeaningfulMessage,
  isNewsletterJid: () => isNewsletterJid,
  isPoll: () => isPoll,
  isReplyTo: () => isReplyTo,
  isSameUser: () => isSameUser,
  isSenderAdmin: () => isSenderAdmin,
  isStatusJid: () => isStatusJid,
  isStatusMessage: () => isStatusMessage,
  isSticker: () => isSticker,
  isUserJid: () => isUserJid,
  isVideo: () => isVideo,
  isViewOnce: () => isViewOnce,
  italic: () => italic,
  jidToNumber: () => jidToNumber,
  jitter: () => jitter,
  joinWithInvite: () => joinWithInvite,
  kickMembers: () => kickMembers,
  leaveGroup: () => leaveGroup,
  loadingBarFrames: () => loadingBarFrames,
  loginHint: () => loginHint,
  markChatUnread: () => markChatUnread,
  markRead: () => markRead,
  matrixFrames: () => matrixFrames,
  mention: () => mention,
  mentionAll: () => mentionAll,
  mentionTag: () => mentionTag,
  menu: () => menu,
  minArgs: () => minArgs,
  mono: () => mono,
  muteChat: () => muteChat,
  muteNewsletter: () => muteNewsletter,
  normalizePhone: () => normalizePhone,
  numberedList: () => numberedList,
  ownerOnly: () => ownerOnly,
  parseCallEvent: () => parseCallEvent,
  parseCommand: () => parseCommand,
  parseDuration: () => parseDuration,
  pick: () => pick,
  pinChat: () => pinChat,
  pinMessage: () => pinMessage,
  playAnimation: () => playAnimation,
  playNamed: () => playNamed,
  playRps: () => playRps,
  prettyPairingCode: () => prettyPairingCode,
  previewCard: () => previewCard,
  printQrHint: () => printQrHint,
  privateOnly: () => privateOnly,
  probeSocketCapabilities: () => probeSocketCapabilities,
  progressBar: () => progressBar,
  promoteAdmins: () => promoteAdmins,
  quote: () => quote,
  randomFact: () => randomFact,
  randomInt: () => randomInt,
  randomJoke: () => randomJoke,
  randomQuote: () => randomQuote,
  randomTrivia: () => randomTrivia,
  react: () => react,
  renderGreeting: () => renderGreeting,
  reply: () => reply,
  replyPoll: () => replyPoll,
  replySticker: () => replySticker,
  request: () => request,
  requestPairingCode: () => requestPairingCode,
  resetWarnings: () => resetWarnings,
  resolveBaileysImport: () => resolveBaileysImport,
  resolveShortUrl: () => resolveShortUrl,
  restoreAuthEncrypted: () => restoreAuthEncrypted,
  retry: () => retry,
  revokeInvite: () => revokeInvite,
  rocketFrames: () => rocketFrames,
  rollDice: () => rollDice,
  rpsMessage: () => rpsMessage,
  scrapeArticle: () => scrapeArticle,
  scrapeGitHubRepo: () => scrapeGitHubRepo,
  scrapeGitHubUser: () => scrapeGitHubUser,
  scrapeImages: () => scrapeImages,
  scrapeJson: () => scrapeJson,
  scrapeLinks: () => scrapeLinks,
  scrapeMetaTags: () => scrapeMetaTags,
  scrapeNpm: () => scrapeNpm,
  scrapeOpenGraph: () => scrapeOpenGraph,
  scrapePreviewCard: () => scrapePreviewCard,
  scrapeSocialPost: () => scrapeSocialPost,
  scrapeTikTok: () => scrapeTikTok,
  scrapeYouTube: () => scrapeYouTube,
  send: () => send,
  sendAudio: () => sendAudio,
  sendContact: () => sendContact,
  sendContacts: () => sendContacts,
  sendDocument: () => sendDocument,
  sendImage: () => sendImage,
  sendLiveLocation: () => sendLiveLocation,
  sendLocation: () => sendLocation,
  sendPoll: () => sendPoll,
  sendStatusImage: () => sendStatusImage,
  sendStatusText: () => sendStatusText,
  sendStatusVideo: () => sendStatusVideo,
  sendSticker: () => sendSticker,
  sendStickerFromUrl: () => sendStickerFromUrl,
  sendToChannel: () => sendToChannel,
  sendVideo: () => sendVideo,
  sendVoiceNote: () => sendVoiceNote,
  setBio: () => setBio,
  setDisappearingMessages: () => setDisappearingMessages,
  setPresence: () => setPresence,
  setProfileName: () => setProfileName,
  shouldReconnect: () => shouldReconnect,
  shuffle: () => shuffle,
  simulateRecording: () => simulateRecording,
  simulateTyping: () => simulateTyping,
  sleep: () => sleep,
  slotsFrames: () => slotsFrames,
  smallCaps: () => smallCaps,
  spinnerFrames: () => spinnerFrames,
  starMessage: () => starMessage,
  startGuessGame: () => startGuessGame,
  stickerAttribution: () => stickerAttribution,
  strike: () => strike,
  suppliedScraperCatalog: () => suppliedScraperCatalog,
  table: () => table,
  tallyPollUpdates: () => tallyPollUpdates,
  timeAgo: () => timeAgo,
  toGroupJid: () => toGroupJid,
  toMentions: () => toMentions,
  toUserJid: () => toUserJid,
  truncate: () => truncate,
  typingDotsFrames: () => typingDotsFrames,
  typingDurationFor: () => typingDurationFor,
  uid: () => uid,
  unblockUser: () => unblockUser,
  unfollowNewsletter: () => unfollowNewsletter,
  universalFollowNewsletter: () => universalFollowNewsletter,
  universalRequestPairingCode: () => universalRequestPairingCode,
  universalUnfollowNewsletter: () => universalUnfollowNewsletter,
  unmuteChat: () => unmuteChat,
  unmuteNewsletter: () => unmuteNewsletter,
  unreact: () => unreact,
  updateDescription: () => updateDescription,
  updateGroupSetting: () => updateGroupSetting,
  updateSubject: () => updateSubject,
  validateScrapeUrl: () => validateScrapeUrl,
  validateStickerBuffer: () => validateStickerBuffer,
  viewOnceNotice: () => viewOnceNotice,
  waitForOpen: () => waitForOpen,
  watchAntiDelete: () => watchAntiDelete,
  watchAutoReact: () => watchAutoReact,
  watchAutoRead: () => watchAutoRead,
  watchCalls: () => watchCalls,
  watchGroupGreetings: () => watchGroupGreetings,
  waveFrames: () => waveFrames
});
module.exports = __toCommonJS(index_exports);

// src/jid/index.ts
var WA_SUFFIX = "@s.whatsapp.net";
var GROUP_SUFFIX = "@g.us";
var LID_SUFFIX = "@lid";
var NEWSLETTER_SUFFIX = "@newsletter";
var BROADCAST_SUFFIX = "@broadcast";
var STATUS_JID = "status@broadcast";
var COUNTRY_CODES = {
  NG: { code: "234", lengths: [10] },
  // Nigeria
  US: { code: "1", lengths: [10] },
  // United States
  GH: { code: "233", lengths: [9] },
  // Ghana
  KE: { code: "254", lengths: [9] },
  // Kenya
  ZA: { code: "27", lengths: [9] },
  // South Africa
  GB: { code: "44", lengths: [10] },
  // UK
  IN: { code: "91", lengths: [10] },
  // India
  BR: { code: "55", lengths: [10, 11] }
  // Brazil
};
function cleanPhone(input) {
  return input.replace(/[\s\-\(\)\.+]/g, "").replace(/^00/, "");
}
function detectCountry(cleaned) {
  if (cleaned.startsWith("234") || cleaned.length === 11 && cleaned.startsWith("0")) return "NG";
  if (cleaned.startsWith("1") && cleaned.length === 11) return "US";
  if (cleaned.startsWith("233")) return "GH";
  if (cleaned.startsWith("254")) return "KE";
  if (cleaned.startsWith("27")) return "ZA";
  return "OTHER";
}
function normalizePhone(input) {
  let cleaned = cleanPhone(String(input));
  if (cleaned.startsWith("0") && cleaned.length === 11) {
    cleaned = "234" + cleaned.slice(1);
  }
  if (cleaned.length === 10 && !cleaned.startsWith("0")) {
    const maybeUs = "1" + cleaned;
    if (maybeUs.length === 11) cleaned = maybeUs;
  }
  const country = detectCountry(cleaned);
  let countryCode = "";
  let national = cleaned;
  if (country === "NG") {
    countryCode = "234";
    national = cleaned.startsWith("234") ? cleaned.slice(3) : cleaned;
  } else if (country === "US") {
    countryCode = "1";
    national = cleaned.startsWith("1") ? cleaned.slice(1) : cleaned;
  } else {
    for (const len of [3, 2, 1]) {
      const possible = cleaned.slice(0, len);
      const found = Object.values(COUNTRY_CODES).find((c) => c.code === possible);
      if (found) {
        countryCode = found.code;
        national = cleaned.slice(len);
        break;
      }
    }
  }
  const e164 = countryCode ? `${countryCode}${national}` : cleaned;
  const isValid = e164.length >= 10 && e164.length <= 15 && /^\d+$/.test(e164);
  return {
    e164,
    jid: `${e164}${WA_SUFFIX}`,
    countryCode,
    national,
    isValid,
    country
  };
}
function toUserJid(input) {
  const str = String(input).trim();
  if (str.endsWith(WA_SUFFIX) || str.endsWith(LID_SUFFIX)) {
    return str;
  }
  if (str.endsWith(GROUP_SUFFIX) || str.endsWith(NEWSLETTER_SUFFIX)) {
    throw new Error(`Expected a user JID or phone number, got group/newsletter: ${str}`);
  }
  return normalizePhone(str).jid;
}
function toGroupJid(input) {
  const str = input.trim();
  if (str.endsWith(GROUP_SUFFIX)) return str;
  if (str.includes("@")) {
    throw new Error(`Invalid group identifier: ${str}`);
  }
  return `${str}${GROUP_SUFFIX}`;
}
function isUserJid(jid) {
  return jid.endsWith(WA_SUFFIX) || jid.endsWith(LID_SUFFIX);
}
function isGroupJid(jid) {
  return jid.endsWith(GROUP_SUFFIX);
}
function isNewsletterJid(jid) {
  return jid.endsWith(NEWSLETTER_SUFFIX);
}
function isStatusJid(jid) {
  return jid === STATUS_JID || jid.endsWith(BROADCAST_SUFFIX);
}
function jidToNumber(jid) {
  return jid.split("@")[0] || jid;
}
function isSameUser(a, b) {
  try {
    const jidA = toUserJid(a);
    const jidB = toUserJid(b);
    return jidA === jidB || jidToNumber(jidA) === jidToNumber(jidB);
  } catch {
    return false;
  }
}
function formatPhone(input, style = "international") {
  const { e164, countryCode, national, country } = normalizePhone(input);
  if (style === "national" && country === "NG") {
    return `0${national}`;
  }
  if (country === "NG") {
    const p1 = national.slice(0, 3);
    const p2 = national.slice(3, 6);
    const p3 = national.slice(6);
    return `+${countryCode} ${p1} ${p2} ${p3}`;
  }
  if (country === "US") {
    const p1 = national.slice(0, 3);
    const p2 = national.slice(3, 6);
    const p3 = national.slice(6);
    return `+${countryCode} (${p1}) ${p2}-${p3}`;
  }
  return `+${e164}`;
}
function toMentions(...inputs) {
  return inputs.map((i) => toUserJid(i));
}
var Jid = {
  USER_SUFFIX: WA_SUFFIX,
  GROUP_SUFFIX,
  LID_SUFFIX,
  NEWSLETTER_SUFFIX,
  STATUS: STATUS_JID
};

// src/human/index.ts
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
async function humanDelay(minMs = 800, maxMs = 2500) {
  await sleep(randomInt(minMs, maxMs));
}
async function simulateTyping(sock, jid, durationMs) {
  await sock.presenceSubscribe(jid);
  await sock.sendPresenceUpdate("composing", jid);
  await sleep(durationMs ?? randomInt(1200, 2800));
  await sock.sendPresenceUpdate("paused", jid);
}
async function simulateRecording(sock, jid, durationMs) {
  await sock.presenceSubscribe(jid);
  await sock.sendPresenceUpdate("recording", jid);
  await sleep(durationMs ?? randomInt(2e3, 5e3));
  await sock.sendPresenceUpdate("paused", jid);
}
async function humanRead(sock, keys, delayMs = 600) {
  await sleep(delayMs);
  await sock.readMessages(keys);
}
function createRateLimiter(minIntervalMs = 1500) {
  let lastSent = 0;
  let queue = Promise.resolve();
  return async function limit(fn) {
    queue = queue.then(async () => {
      const now = Date.now();
      const elapsed = now - lastSent;
      if (elapsed < minIntervalMs) await sleep(minIntervalMs - elapsed);
      lastSent = Date.now();
    });
    await queue;
    return fn();
  };
}
function jitter(baseMs, variance = 0.3) {
  const amount = baseMs * variance;
  return Math.round(baseMs + (Math.random() * amount * 2 - amount));
}
async function goOnline(sock, jid) {
  await sock.presenceSubscribe(jid).catch(() => void 0);
  await sock.sendPresenceUpdate("available", jid);
}
async function goOffline(sock, jid) {
  await sock.sendPresenceUpdate("unavailable", jid).catch(() => void 0);
}
function typingDurationFor(text, opts = {}) {
  const words = text.trim().split(/\s+/).filter(Boolean).length || 1;
  const wpm = opts.wpm ?? 45;
  const ms = Math.round(words / wpm * 6e4 * 0.35);
  const min = opts.min ?? 900;
  const max = opts.max ?? 6e3;
  return Math.min(max, Math.max(min, jitter(ms, 0.25)));
}
async function humanReply(sock, jid, replyText) {
  await sock.presenceSubscribe(jid).catch(() => void 0);
  await sleep(randomInt(400, 1100));
  await simulateTyping(sock, jid, typingDurationFor(replyText));
}

// src/message/index.ts
function getText(message) {
  if (!message?.message) return "";
  const m = message.message;
  return (m.conversation || m.extendedTextMessage?.text || m.imageMessage?.caption || m.videoMessage?.caption || m.documentMessage?.caption || m.buttonsResponseMessage?.selectedDisplayText || m.listResponseMessage?.title || m.templateButtonReplyMessage?.selectedDisplayText || m.reactionMessage?.text || m.pollUpdateMessage?.vote?.selectedOptions?.join?.(", ") || "").trim();
}
function getSender(message) {
  return message.key.fromMe ? message.key.participant || message.key.remoteJid || "" : message.key.participant || message.key.remoteJid || "";
}
function getChatJid(message) {
  return message.key.remoteJid || "";
}
function isGroupMessage(message) {
  return (message.key.remoteJid || "").endsWith("@g.us");
}
function getMessageType(message) {
  const m = message.message;
  if (!m) return "unknown";
  if (m.conversation || m.extendedTextMessage) return "text";
  if (m.imageMessage) return "image";
  if (m.videoMessage) return "video";
  if (m.audioMessage) return m.audioMessage.ptt ? "ptt" : "audio";
  if (m.stickerMessage) return "sticker";
  if (m.documentMessage) return "document";
  if (m.contactMessage || m.contactsArrayMessage) return "contact";
  if (m.locationMessage || m.liveLocationMessage) return "location";
  if (m.pollCreationMessageV3 || m.pollCreationMessage) return "poll";
  if (m.reactionMessage) return "reaction";
  if (m.protocolMessage) return "protocol";
  return Object.keys(m)[0] || "unknown";
}
function getQuoted(message) {
  const ctx = message.message?.extendedTextMessage?.contextInfo || message.message?.imageMessage?.contextInfo || message.message?.videoMessage?.contextInfo;
  return ctx?.quotedMessage;
}
function getQuotedText(message) {
  const q = getQuoted(message);
  if (!q) return "";
  return getText({ key: {}, message: q });
}
function getMentions(message) {
  const ctx = message.message?.extendedTextMessage?.contextInfo || message.message?.imageMessage?.contextInfo || message.message?.videoMessage?.contextInfo;
  return ctx?.mentionedJid || [];
}
function isBotMentioned(message, botJid2) {
  const num = botJid2.split("@")[0].split(":")[0];
  return getMentions(message).some((j) => j.split("@")[0].split(":")[0] === num);
}
function isReplyTo(message, target3) {
  const ctx = message.message?.extendedTextMessage?.contextInfo || message.message?.imageMessage?.contextInfo || message.message?.videoMessage?.contextInfo;
  return !!ctx?.stanzaId && ctx.stanzaId === target3.key.id;
}
async function reply(sock, message, content, options = {}) {
  const jid = getChatJid(message);
  const payload = typeof content === "string" ? { text: content } : content;
  if (options.mentions?.length) {
    ;
    payload.mentions = options.mentions.map((m) => toUserJid(m));
  }
  return sock.sendMessage(jid, payload, {
    quoted: options.quoted === false ? void 0 : message,
    ephemeralExpiration: options.ephemeral
  });
}
async function send(sock, jid, content, options = {}) {
  const target3 = jid.includes("@") ? jid : toUserJid(jid);
  const payload = typeof content === "string" ? { text: content } : content;
  if (options.mentions?.length) {
    ;
    payload.mentions = toMentions(...options.mentions);
  }
  if (options.typing) {
    const duration = typeof options.typing === "number" ? options.typing : void 0;
    await simulateTyping(sock, target3, duration);
  }
  if (options.delay) await humanDelay(options.delay[0], options.delay[1]);
  return sock.sendMessage(target3, payload, {
    quoted: void 0,
    ephemeralExpiration: options.ephemeral
  });
}
async function react(sock, message, emoji) {
  return sock.sendMessage(getChatJid(message), { react: { text: emoji, key: message.key } });
}
async function unreact(sock, message) {
  return react(sock, message, "");
}
async function mention(sock, jid, text, users, options = {}) {
  return send(sock, jid, { text, mentions: toMentions(...users) }, options);
}
async function mentionAll(sock, jid, text, participants, options = {}) {
  return send(sock, jid, { text, mentions: participants }, options);
}
async function editMessage(sock, original, newText) {
  return sock.sendMessage(getChatJid(original), { text: newText, edit: original.key });
}
async function deleteMessage(sock, message) {
  return sock.sendMessage(getChatJid(message), { delete: message.key });
}
async function forward(sock, jid, message, force = false) {
  const target3 = jid.includes("@") ? jid : toUserJid(jid);
  return sock.sendMessage(target3, { forward: message, force });
}
async function forwardMany(sock, jids, message, opts = {}) {
  const out = [];
  for (const jid of jids) {
    out.push(await forward(sock, jid, message));
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs));
  }
  return out;
}
async function broadcast(sock, jids, content, opts = {}) {
  const out = [];
  for (const jid of jids) {
    out.push(await send(sock, jid, content));
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs));
  }
  return out;
}
async function sendImage(sock, jid, image, opts = {}) {
  return sock.sendMessage(jid.includes("@") ? jid : toUserJid(jid), { image, caption: opts.caption, mentions: opts.mentions }, opts.quoted ? { quoted: opts.quoted } : void 0);
}
async function sendVideo(sock, jid, video, opts = {}) {
  return sock.sendMessage(
    jid.includes("@") ? jid : toUserJid(jid),
    { video, caption: opts.caption, gifPlayback: opts.gif, mentions: opts.mentions },
    opts.quoted ? { quoted: opts.quoted } : void 0
  );
}
async function sendAudio(sock, jid, audio, opts = {}) {
  return sock.sendMessage(
    jid.includes("@") ? jid : toUserJid(jid),
    { audio, mimetype: opts.ptt ? "audio/ogg; codecs=opus" : "audio/mp4", ptt: opts.ptt },
    opts.quoted ? { quoted: opts.quoted } : void 0
  );
}
async function sendVoiceNote(sock, jid, audio, opts = {}) {
  return sendAudio(sock, jid, audio, { ...opts, ptt: true });
}
async function sendDocument(sock, jid, document, opts = {}) {
  return sock.sendMessage(
    jid.includes("@") ? jid : toUserJid(jid),
    { document, fileName: opts.fileName || "file", mimetype: opts.mimetype || "application/octet-stream", caption: opts.caption },
    opts.quoted ? { quoted: opts.quoted } : void 0
  );
}
async function markRead(sock, message) {
  await sock.readMessages([message.key]);
}
async function pinMessage(sock, message, pin = true) {
  const fn = sock.sendMessage;
  void fn;
  await sock.chatModify?.({ pin: pin ? true : false }, getChatJid(message));
}
async function starMessage(sock, message, star = true) {
  await sock.chatModify?.({ star: { messages: [{ id: message.key.id, fromMe: !!message.key.fromMe }], star } }, getChatJid(message));
}
function hasMedia(message) {
  const m = message.message;
  if (!m) return false;
  return !!(m.imageMessage || m.videoMessage || m.audioMessage || m.documentMessage || m.stickerMessage);
}
function isImage(message) {
  return !!message.message?.imageMessage;
}
function isVideo(message) {
  return !!message.message?.videoMessage;
}
function isAudio(message) {
  return !!message.message?.audioMessage;
}
function isSticker(message) {
  return !!message.message?.stickerMessage;
}
function isDocument(message) {
  return !!message.message?.documentMessage;
}
function isPoll(message) {
  return !!message.message?.pollCreationMessageV3 || !!message.message?.pollCreationMessage;
}

// src/media/index.ts
var import_baileys = require("@whiskeysockets/baileys");
var import_promises3 = require("fs/promises");
var import_node_path2 = require("path");
var import_node_os = require("os");
var import_node_crypto2 = require("crypto");

// src/downloader/index.ts
var import_node_fs = require("fs");
var import_promises = require("fs/promises");
var import_node_path = require("path");
var import_promises2 = require("stream/promises");
var import_node_stream = require("stream");
var import_node_crypto = require("crypto");
function safeName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 180) || `download-${(0, import_node_crypto.randomBytes)(5).toString("hex")}`;
}
async function downloadUrl(url, options = {}) {
  const { maxBytes = 50 * 1024 * 1024, timeoutMs = 3e4, headers } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok) throw new Error(`Download failed with ${response.status}`);
    const declared = Number(response.headers.get("content-length") || 0);
    if (declared > maxBytes) throw new Error(`Download exceeds ${maxBytes} byte limit`);
    if (!response.body) throw new Error("Download returned an empty body");
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error(`Download exceeds ${maxBytes} byte limit`);
      }
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks);
  } finally {
    clearTimeout(timer);
  }
}
async function downloadUrlToFile(url, options = {}) {
  const directory = options.directory || (0, import_node_path.join)(process.cwd(), "downloads");
  const timeoutMs = options.timeoutMs ?? 3e4;
  const maxBytes = options.maxBytes ?? 50 * 1024 * 1024;
  await (0, import_promises.mkdir)(directory, { recursive: true });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { headers: options.headers, signal: controller.signal });
    if (!response.ok || !response.body) throw new Error(`Download failed with ${response.status}`);
    const filename = safeName(
      options.filename || new URL(url).pathname.split("/").pop() || `download-${Date.now()}`
    );
    const destination = (0, import_node_path.join)(directory, filename);
    const temporary = `${destination}.part`;
    let bytes = 0;
    try {
      await (0, import_promises2.pipeline)(
        import_node_stream.Readable.fromWeb(response.body),
        async function* (source) {
          for await (const chunk2 of source) {
            bytes += Buffer.byteLength(chunk2);
            if (bytes > maxBytes) throw new Error("Download exceeds byte limit");
            yield chunk2;
          }
        },
        (0, import_node_fs.createWriteStream)(temporary)
      );
      await (0, import_promises.rename)(temporary, destination);
      return {
        path: destination,
        filename,
        contentType: response.headers.get("content-type"),
        bytes
      };
    } catch (error) {
      await (0, import_promises.rm)(temporary, { force: true });
      throw error;
    }
  } finally {
    clearTimeout(timer);
  }
}
function extensionFromContentType(contentType) {
  const type = contentType?.split(";")[0]?.trim();
  const map = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "video/mp4": ".mp4",
    "audio/mpeg": ".mp3",
    "audio/ogg": ".ogg",
    "application/pdf": ".pdf"
  };
  return map[type || ""] || (0, import_node_path.extname)(type || "") || "";
}

// src/media/index.ts
async function downloadMedia(message, sock) {
  const buffer = await (0, import_baileys.downloadMediaMessage)(
    message,
    "buffer",
    {},
    {
      logger: void 0,
      reuploadRequest: sock ? (msg) => sock.updateMediaMessage(msg) : async () => {
        throw new Error("A socket is required to re-upload expired media");
      }
    }
  );
  return buffer;
}
async function downloadToFile(message, options = {}) {
  const buffer = await downloadMedia(message, options.sock);
  const dir = options.dir || (0, import_node_path2.join)((0, import_node_os.tmpdir)(), "waplus-media");
  await (0, import_promises3.mkdir)(dir, { recursive: true });
  const ext = getExtension(message);
  const name = options.filename || `media-${(0, import_node_crypto2.randomBytes)(6).toString("hex")}`;
  const filePath = (0, import_node_path2.join)(dir, `${name}.${ext}`);
  await (0, import_promises3.writeFile)(buffer, filePath);
  return filePath;
}
function getExtension(message) {
  const m = message.message;
  if (!m) return "bin";
  if (m.imageMessage) return m.imageMessage.mimetype?.includes("png") ? "png" : "jpg";
  if (m.stickerMessage) return "webp";
  if (m.videoMessage) return "mp4";
  if (m.audioMessage) return m.audioMessage.ptt ? "ogg" : "mp3";
  if (m.documentMessage) {
    const name = m.documentMessage.fileName || "";
    const parts = name.split(".");
    if (parts.length > 1) return parts.pop();
    return "bin";
  }
  return "bin";
}
function getMimetype(message) {
  const m = message.message;
  if (!m) return void 0;
  return m.imageMessage?.mimetype || m.videoMessage?.mimetype || m.audioMessage?.mimetype || m.stickerMessage?.mimetype || m.documentMessage?.mimetype || void 0;
}
async function downloadContent(mediaMessage, type) {
  const stream = await (0, import_baileys.downloadContentFromMessage)(mediaMessage, type);
  const chunks = [];
  for await (const chunk2 of stream) chunks.push(chunk2);
  return Buffer.concat(chunks);
}
function getCaption(message) {
  const m = message.message;
  if (!m) return "";
  return (m.imageMessage?.caption || m.videoMessage?.caption || m.documentMessage?.caption || "").trim();
}
function getMediaSize(message) {
  const m = message.message;
  if (!m) return 0;
  return Number(m.imageMessage?.fileLength || m.videoMessage?.fileLength || m.audioMessage?.fileLength || m.documentMessage?.fileLength || m.stickerMessage?.fileLength || 0);
}
async function fetchMediaBuffer(url, opts = {}) {
  return downloadUrl(url, { timeoutMs: opts.timeoutMs ?? 2e4, maxBytes: opts.maxBytes ?? 15 * 1024 * 1024 });
}
function isViewOnce(message) {
  const m = message.message;
  if (!m) return false;
  return !!(m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension);
}

// src/sticker/index.ts
var MAX_STICKER_BYTES = 1024 * 1024;
function normalizeJid(jid) {
  return jid.includes("@") ? jid : `${jid.replace(/\D/g, "")}@s.whatsapp.net`;
}
function validateStickerBuffer(buf) {
  if (!Buffer.isBuffer(buf) || buf.length === 0) return { ok: false, reason: "Empty sticker buffer" };
  if (buf.length > 2 * MAX_STICKER_BYTES) return { ok: false, reason: `Sticker is ${(buf.length / 1024).toFixed(0)}KB \u2014 keep it under ~1MB` };
  return { ok: true };
}
async function sendSticker(sock, jid, sticker, meta2 = {}, opts = {}) {
  const check = validateStickerBuffer(sticker);
  if (!check.ok) throw new Error(check.reason);
  void meta2;
  return sock.sendMessage(normalizeJid(jid), { sticker }, opts.quoted ? { quoted: opts.quoted } : void 0);
}
async function sendStickerFromUrl(sock, jid, url, meta2 = {}, opts = {}) {
  const buf = await downloadUrl(url, { timeoutMs: opts.timeoutMs ?? 2e4, maxBytes: 2 * MAX_STICKER_BYTES });
  return sendSticker(sock, jid, buf, meta2, opts);
}
async function replySticker(sock, message, sticker, meta2 = {}) {
  const jid = message.key.remoteJid;
  if (!jid) throw new Error("Cannot reply: message has no chat JID");
  return sendSticker(sock, jid, sticker, meta2, { quoted: message });
}
function stickerAttribution(meta2 = {}) {
  const pack = meta2.pack || "waplus";
  const author = meta2.author || "XADON";
  return `${pack} \u2022 by ${author}`;
}

// src/command/index.ts
function parseCommand(message, options = {}) {
  const text = getText(message);
  if (!text) return null;
  const prefixes = options.prefixes ?? [".", "!", "/", "#"];
  const prefix = prefixes.find((p) => text.startsWith(p));
  if (!prefix) return null;
  const withoutPrefix = text.slice(prefix.length).trim();
  if (!withoutPrefix) return null;
  const parts = withoutPrefix.split(/\s+/);
  let command = parts.shift() || "";
  if (options.caseInsensitive !== false) {
    command = command.toLowerCase();
  }
  const args = parts;
  const argString = parts.join(" ");
  const sender = getSender(message);
  if (options.allowlist?.length) {
    const allowed = options.allowlist.some(
      (a) => sender.includes(String(a).replace(/\D/g, ""))
    );
    if (!allowed) return null;
  }
  if (options.blocklist?.length) {
    const blocked = options.blocklist.some(
      (b) => sender.includes(String(b).replace(/\D/g, ""))
    );
    if (blocked) return null;
  }
  return {
    text,
    command,
    args,
    argString,
    prefix,
    sender,
    isGroup: isGroupMessage(message),
    message
  };
}
function createRouter(options = {}) {
  const handlers = /* @__PURE__ */ new Map();
  const aliasMap = /* @__PURE__ */ new Map();
  const middlewares = [];
  const normalize = (name) => options.caseInsensitive !== false ? name.toLowerCase() : name;
  return {
    /**
     * Register a command.
     * Supports string name or full meta object with aliases/description.
     */
    on(nameOrMeta, handler) {
      const meta2 = typeof nameOrMeta === "string" ? { name: nameOrMeta } : nameOrMeta;
      const primary = normalize(meta2.name);
      handlers.set(primary, { meta: { ...meta2, name: primary }, handler });
      for (const alias of meta2.aliases || []) {
        aliasMap.set(normalize(alias), primary);
      }
      return this;
    },
    /**
     * Add middleware that runs before every command.
     * Return false to stop processing.
     */
    use(mw) {
      middlewares.push(mw);
      return this;
    },
    /**
     * Try to handle an incoming message.
     * Returns true if a command was handled.
     */
    async handle(message) {
      const ctx = parseCommand(message, options);
      if (!ctx) return false;
      const resolved = aliasMap.get(ctx.command) || ctx.command;
      ctx.command = resolved;
      for (const mw of middlewares) {
        const ok2 = await mw(ctx);
        if (!ok2) return false;
      }
      const entry = handlers.get(resolved);
      if (!entry) return false;
      await entry.handler(ctx);
      return true;
    },
    /**
     * Get all registered primary command names
     */
    get commands() {
      return Array.from(handlers.keys());
    },
    /**
     * Get full command metadata (for building help menus)
     */
    getCommandsMeta() {
      return Array.from(handlers.values()).map((h) => h.meta);
    },
    /**
     * Generate a clean help text for all registered commands.
     */
    help(title = "Available Commands") {
      const metas = this.getCommandsMeta();
      if (metas.length === 0) return `${title}

No commands registered.`;
      const byCategory = /* @__PURE__ */ new Map();
      for (const meta2 of metas) {
        const cat = meta2.category || "General";
        const list = byCategory.get(cat) || [];
        list.push(meta2);
        byCategory.set(cat, list);
      }
      const lines = [`*${title}*`, ""];
      for (const [category, list] of byCategory) {
        lines.push(`*${category}*`);
        for (const cmd of list) {
          const aliases = cmd.aliases && cmd.aliases.length > 0 ? ` (${cmd.aliases.map((a) => `.${a}`).join(", ")})` : "";
          const desc = cmd.description ? ` \u2014 ${cmd.description}` : "";
          const usage = cmd.usage ? `
  _Usage: ${cmd.usage}_` : "";
          lines.push(`\u2022 \`.${cmd.name}\`${aliases}${desc}${usage}`);
        }
        lines.push("");
      }
      return lines.join("\n").trim();
    }
  };
}

// src/guards/index.ts
function ownerOnly(owners) {
  const ownerSet = new Set(
    owners.map((o) => jidToNumber(toUserJid(String(o))))
  );
  return (ctx) => {
    const senderNum = jidToNumber(ctx.sender);
    if (ownerSet.has(senderNum)) return true;
    return "This command is restricted to the bot owner.";
  };
}
function cooldown(seconds) {
  const map = /* @__PURE__ */ new Map();
  return (ctx) => {
    const key = `${ctx.command}:${jidToNumber(ctx.sender)}`;
    const now = Date.now();
    const until = map.get(key) || 0;
    if (now < until) {
      const left = Math.ceil((until - now) / 1e3);
      return `Please wait ${left}s before using this command again.`;
    }
    map.set(key, now + seconds * 1e3);
    return true;
  };
}
function groupOnly(ctx) {
  if (ctx.isGroup) return true;
  return "This command can only be used in groups.";
}
function privateOnly(ctx) {
  if (!ctx.isGroup) return true;
  return "This command can only be used in private chat.";
}
function minArgs(count, usage) {
  return (ctx) => {
    if (ctx.args.length >= count) return true;
    return usage ? `Usage: ${usage}` : `This command requires at least ${count} argument(s).`;
  };
}
function composeGuards(...guards) {
  return async (ctx) => {
    for (const guard of guards) {
      const result = await guard(ctx);
      if (result !== true) return result;
    }
    return true;
  };
}
function asMiddleware(guard, onBlock) {
  return async (ctx) => {
    const result = await guard(ctx);
    if (result === true) return true;
    if (onBlock) await onBlock(ctx, result);
    return false;
  };
}

// src/group/index.ts
async function getGroupMeta(sock, jid) {
  return sock.groupMetadata(jid);
}
async function isGroupAdmin(sock, groupJid, userJid) {
  const meta2 = await getGroupMeta(sock, groupJid);
  const target3 = jidToNumber(toUserJid(userJid));
  const participant = meta2.participants.find((p) => jidToNumber(p.id) === target3 || p.id === userJid);
  return participant?.admin === "admin" || participant?.admin === "superadmin";
}
async function isBotAdmin(sock, groupJid) {
  const botJid2 = sock.user?.id;
  if (!botJid2) return false;
  const clean = botJid2.split(":")[0] + "@s.whatsapp.net";
  return isGroupAdmin(sock, groupJid, clean);
}
async function getGroupAdmins(sock, groupJid) {
  const meta2 = await getGroupMeta(sock, groupJid);
  return meta2.participants.filter((p) => p.admin === "admin" || p.admin === "superadmin").map((p) => p.id);
}
async function getParticipantCount(sock, groupJid) {
  const meta2 = await getGroupMeta(sock, groupJid);
  return meta2.participants.length;
}
async function isSenderAdmin(sock, message) {
  if (!isGroupMessage(message)) return false;
  return isGroupAdmin(sock, getChatJid(message), getSender(message));
}
async function kickMembers(sock, groupJid, members) {
  await sock.groupParticipantsUpdate(groupJid, members, "remove");
}
async function addMembers(sock, groupJid, members) {
  await sock.groupParticipantsUpdate(groupJid, members, "add");
}
async function promoteAdmins(sock, groupJid, members) {
  await sock.groupParticipantsUpdate(groupJid, members, "promote");
}
async function demoteAdmins(sock, groupJid, members) {
  await sock.groupParticipantsUpdate(groupJid, members, "demote");
}
async function updateSubject(sock, groupJid, subject) {
  await sock.groupUpdateSubject(groupJid, subject);
}
async function updateDescription(sock, groupJid, description) {
  await sock.groupUpdateDescription(groupJid, description);
}
async function updateGroupSetting(sock, groupJid, setting) {
  await sock.groupSettingUpdate(groupJid, setting);
}
async function leaveGroup(sock, groupJid) {
  await sock.groupLeave(groupJid);
}
async function getInviteCode(sock, groupJid) {
  return await sock.groupInviteCode(groupJid);
}
async function getInviteLink(sock, groupJid) {
  const code = await getInviteCode(sock, groupJid);
  return `https://chat.whatsapp.com/${code}`;
}
async function revokeInvite(sock, groupJid) {
  return await sock.groupRevokeInvite(groupJid);
}
async function joinWithInvite(sock, code) {
  const clean = code.split("/").pop() || code;
  return sock.groupAcceptInvite(clean);
}
async function approveJoinRequest(sock, groupJid, participant, approve = true) {
  const fn = sock.groupRequestParticipantsUpdate;
  if (typeof fn !== "function") throw new Error("Your Baileys version does not support join-request approval");
  await fn(groupJid, [participant], approve ? "approve" : "reject");
}
async function getJoinRequests(sock, groupJid) {
  const fn = sock.groupRequestParticipantsList;
  if (typeof fn !== "function") return [];
  return fn(groupJid);
}
async function groupInfoCard(sock, groupJid) {
  const meta2 = await getGroupMeta(sock, groupJid);
  const admins = meta2.participants.filter((p) => p.admin).length;
  return [`*${meta2.subject}*`, "", `\u{1F465} Members: ${meta2.participants.length}`, `\u{1F6E1}\uFE0F Admins: ${admins}`, `\u{1F194} ${groupJid}`, meta2.desc ? `
\u{1F4DD} ${meta2.desc.slice(0, 300)}` : ""].join("\n").trim();
}

// src/newsletter/index.ts
function need(fn, name) {
  if (typeof fn === "function") return fn.bind(void 0);
  throw new Error(`${name} is not supported by your Baileys version \u2014 upgrade @whiskeysockets/baileys`);
}
function call(sock, names, ...args) {
  for (const n of names) {
    if (typeof sock[n] === "function") return sock[n](...args);
  }
  throw new Error(
    `None of [${names.join(", ")}] exist on your Baileys socket \u2014 upgrade @whiskeysockets/baileys for newsletter support`
  );
}
async function followNewsletter(sock, idOrInvite) {
  return call(sock, ["newsletterFollow", "newsletterSubscribeWithInvite"], idOrInvite);
}
async function unfollowNewsletter(sock, idOrInvite) {
  return call(sock, ["newsletterUnfollow", "newsletterUnsubscribe"], idOrInvite);
}
async function fetchNewsletterMeta(sock, idOrInvite, role = "GUEST") {
  return call(sock, ["newsletterMetadata", "newsletterFetchMetadata"], "invite", idOrInvite, role);
}
async function sendToChannel(sock, channelJid, text, opts = {}) {
  if (typeof sock.sendMessage !== "function") throw new Error("Socket has no sendMessage");
  void need;
  return sock.sendMessage(channelJid, { text }, opts.quoted ? { quoted: opts.quoted } : void 0);
}
async function muteNewsletter(sock, jid) {
  return call(sock, ["newsletterMute", "newsletterUpdateNotificationMode"], jid, "MUTE");
}
async function unmuteNewsletter(sock, jid) {
  return call(sock, ["newsletterUnmute", "newsletterUpdateNotificationMode"], jid, "UNMUTE");
}

// src/status/index.ts
var STATUS_JID2 = "status@broadcast";
async function sendStatusText(sock, text, opts = {}) {
  return sock.sendMessage(STATUS_JID2, {
    text,
    textArgb: 4294967295,
    backgroundArgb: opts.backgroundColor ? parseInt(opts.backgroundColor.replace("#", "0xff"), 16) : 4279203438,
    font: opts.font ?? 0
  });
}
async function sendStatusImage(sock, image, caption) {
  return sock.sendMessage(STATUS_JID2, { image, caption });
}
async function sendStatusVideo(sock, video, caption) {
  return sock.sendMessage(STATUS_JID2, { video, caption });
}
function isStatusMessage(message) {
  return message.key.remoteJid === STATUS_JID2;
}

// src/contact/index.ts
function target(jid) {
  return jid.includes("@") ? jid : normalizePhone(jid).jid;
}
function buildVCard(phone, displayName, org) {
  const num = normalizePhone(phone).e164;
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${displayName}`,
    org ? `ORG:${org};` : void 0,
    `TEL;type=CELL;type=VOICE;waid=${num}:+${num}`,
    "END:VCARD"
  ].filter(Boolean).join("\n");
}
async function sendContact(sock, jid, phone, displayName, opts = {}) {
  const vcard = buildVCard(phone, displayName, opts.org);
  return sock.sendMessage(target(jid), { contacts: { displayName, contacts: [{ vcard }] } }, opts.quoted ? { quoted: opts.quoted } : void 0);
}
async function sendContacts(sock, jid, list, opts = {}) {
  const displayName = list.map((c) => c.name).join(", ");
  const contacts = list.map((c) => ({ vcard: buildVCard(c.phone, c.name, c.org) }));
  return sock.sendMessage(target(jid), { contacts: { displayName, contacts } }, opts.quoted ? { quoted: opts.quoted } : void 0);
}
function getDisplayName(message, fallback = "Unknown") {
  return message.pushName || message.notify || (message.key.participant || message.key.remoteJid || fallback);
}
async function checkOnWhatsApp(sock, phones) {
  if (typeof sock.onWhatsApp !== "function") throw new Error("checkOnWhatsApp needs sock.onWhatsApp (Baileys >= 6)");
  const jids = phones.map((p) => normalizePhone(p).jid);
  const res = await sock.onWhatsApp(...jids);
  return res.map((r, i) => ({ phone: normalizePhone(phones[i]).e164, jid: r.jid, exists: !!r.exists }));
}

// src/location/index.ts
function target2(jid) {
  return jid.includes("@") ? jid : `${jid.replace(/\D/g, "")}@s.whatsapp.net`;
}
async function sendLocation(sock, jid, latitude, longitude, opts = {}) {
  return sock.sendMessage(
    target2(jid),
    { location: { degreesLatitude: latitude, degreesLongitude: longitude, name: opts.name, address: opts.address } },
    opts.quoted ? { quoted: opts.quoted } : void 0
  );
}
async function sendLiveLocation(sock, jid, latitude, longitude, opts = {}) {
  return sock.sendMessage(
    target2(jid),
    {
      liveLocation: {
        degreesLatitude: latitude,
        degreesLongitude: longitude,
        caption: opts.caption,
        sequenceNumber: 0
      }
    },
    opts.quoted ? { quoted: opts.quoted } : void 0
  );
}

// src/privacy/index.ts
async function blockUser(sock, jid) {
  if (typeof sock.updateBlockStatus !== "function") throw new Error("blockUser needs a Baileys socket with updateBlockStatus");
  const target3 = jid.includes("@") ? jid : `${String(jid).replace(/\D/g, "")}@s.whatsapp.net`;
  await sock.updateBlockStatus(target3, "block");
}
async function unblockUser(sock, jid) {
  if (typeof sock.updateBlockStatus !== "function") throw new Error("unblockUser needs a Baileys socket with updateBlockStatus");
  const target3 = jid.includes("@") ? jid : `${String(jid).replace(/\D/g, "")}@s.whatsapp.net`;
  await sock.updateBlockStatus(target3, "unblock");
}
async function getBlocklist(sock) {
  if (typeof sock.fetchBlocklist !== "function") return [];
  return sock.fetchBlocklist();
}

// src/store/index.ts
function messageKeyId(message) {
  const k = message.key;
  return `${k.remoteJid}|${k.id}|${k.participant || ""}|${k.fromMe ? 1 : 0}`;
}
var MessageStore = class {
  map = /* @__PURE__ */ new Map();
  maxSize;
  ttlMs;
  constructor(options = {}) {
    this.maxSize = options.maxSize ?? 1e3;
    this.ttlMs = options.ttlMs ?? 30 * 60 * 1e3;
  }
  set(message) {
    if (!message.key?.id) return;
    this.cleanup();
    this.map.set(messageKeyId(message), { message, storedAt: Date.now() });
    if (this.map.size > this.maxSize) {
      const firstKey = this.map.keys().next().value;
      if (firstKey) this.map.delete(firstKey);
    }
  }
  get(message) {
    return this.map.get(messageKeyId(message))?.message;
  }
  getById(remoteJid, id) {
    for (const entry of this.map.values()) {
      if (entry.message.key.remoteJid === remoteJid && entry.message.key.id === id) return entry.message;
    }
    return void 0;
  }
  has(message) {
    return this.map.has(messageKeyId(message));
  }
  delete(message) {
    return this.map.delete(messageKeyId(message));
  }
  get size() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  // ── 0.2.0 ────────────────────────────────────
  /** Most recent N messages (newest last). */
  recent(limit = 20) {
    return [...this.map.values()].sort((a, b) => a.storedAt - b.storedAt).slice(-limit).map((e) => e.message);
  }
  /** All messages in one chat (bounded, newest last). */
  byChat(remoteJid, limit = 50) {
    const out = [];
    for (const e of this.map.values()) {
      if (e.message.key.remoteJid === remoteJid) out.push(e.message);
    }
    return out.sort((a, b) => Number(a.messageTimestamp || 0) - Number(b.messageTimestamp || 0)).slice(-limit);
  }
  /** Case-insensitive text search across cached messages. */
  search(query, limit = 20) {
    const q = query.toLowerCase();
    const out = [];
    for (const e of this.map.values()) {
      if (getText(e.message).toLowerCase().includes(q)) {
        out.push(e.message);
        if (out.length >= limit) break;
      }
    }
    return out;
  }
  /** Anti-delete lookup: was this deleted message cached? */
  resolveDeleted(remoteJid, id) {
    return this.getById(remoteJid, id);
  }
  cleanup() {
    const now = Date.now();
    for (const [key, entry] of this.map) {
      if (now - entry.storedAt > this.ttlMs) this.map.delete(key);
    }
  }
};

// src/connection/index.ts
var import_baileys2 = require("@whiskeysockets/baileys");
function shouldReconnect(lastDisconnect) {
  const statusCode = lastDisconnect?.error?.output?.statusCode;
  return statusCode !== import_baileys2.DisconnectReason.loggedOut;
}
function getDisconnectReason(lastDisconnect) {
  const statusCode = lastDisconnect?.error?.output?.statusCode;
  const reasons = {
    [import_baileys2.DisconnectReason.loggedOut]: "Logged out \u2014 scan QR / pair again",
    [import_baileys2.DisconnectReason.connectionClosed]: "Connection closed",
    [import_baileys2.DisconnectReason.connectionLost]: "Connection lost",
    [import_baileys2.DisconnectReason.connectionReplaced]: "Connection replaced (another session took over)",
    [import_baileys2.DisconnectReason.badSession]: "Bad session data",
    [import_baileys2.DisconnectReason.restartRequired]: "Restart required",
    [import_baileys2.DisconnectReason.multideviceMismatch]: "Multi-device mismatch"
  };
  return reasons[statusCode] || `Unknown disconnect (${statusCode})`;
}
function waitForOpen(sock, timeoutMs = 6e4) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("Timed out waiting for WhatsApp connection"));
    }, timeoutMs);
    const onUpdate = (update) => {
      if (update.connection === "open") {
        cleanup();
        resolve();
      }
      if (update.connection === "close") {
        cleanup();
        reject(new Error(getDisconnectReason(update.lastDisconnect)));
      }
    };
    const cleanup = () => {
      clearTimeout(timer);
      sock.ev.off("connection.update", onUpdate);
    };
    sock.ev.on("connection.update", onUpdate);
  });
}
function isMeaningfulMessage(msg) {
  if (!msg.message) return false;
  if (msg.key.remoteJid === "status@broadcast") return false;
  if (msg.message.protocolMessage) return false;
  if (msg.message.reactionMessage) return false;
  return true;
}

// src/pipeline/index.ts
function createPipeline(options = {}) {
  const middlewares = [];
  return {
    use(mw) {
      middlewares.push(mw);
      return this;
    },
    async run(message) {
      if (options.skipNonMeaningful !== false && !isMeaningfulMessage(message)) {
        return false;
      }
      let stopped = false;
      const ctx = {
        message,
        stop: () => {
          stopped = true;
        },
        get stopped() {
          return stopped;
        }
      };
      for (const mw of middlewares) {
        const result = await mw(ctx);
        if (stopped || result === false) return false;
      }
      return true;
    },
    get length() {
      return middlewares.length;
    }
  };
}

// src/poll/index.ts
async function sendPoll(sock, jid, name, values, options = {}) {
  if (values.length < 2) {
    throw new Error("A poll needs at least 2 options");
  }
  if (values.length > 12) {
    throw new Error("WhatsApp polls support a maximum of 12 options");
  }
  return sock.sendMessage(
    jid,
    {
      poll: {
        name,
        values,
        selectableCount: options.selectableCount ?? 1
      }
    },
    { quoted: options.quoted }
  );
}
async function replyPoll(sock, message, name, values, options = {}) {
  return sendPoll(sock, getChatJid(message), name, values, {
    ...options,
    quoted: message
  });
}

// src/session/index.ts
var import_promises4 = require("fs/promises");
var import_node_path3 = require("path");
async function ensureAuthDir(dir = "./auth") {
  await (0, import_promises4.mkdir)(dir, { recursive: true });
  return dir;
}
async function backupAuthDir(authDir = "./auth", backupRoot = "./auth-backups") {
  await (0, import_promises4.mkdir)(backupRoot, { recursive: true });
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
  const target3 = (0, import_node_path3.join)(backupRoot, `auth-${stamp}`);
  await (0, import_promises4.mkdir)(target3, { recursive: true });
  let entries = [];
  try {
    entries = await (0, import_promises4.readdir)(authDir);
  } catch {
    return target3;
  }
  for (const name of entries) {
    const src = (0, import_node_path3.join)(authDir, name);
    const info = await (0, import_promises4.stat)(src);
    if (info.isFile()) {
      await (0, import_promises4.copyFile)(src, (0, import_node_path3.join)(target3, name));
    }
  }
  return target3;
}
function getBotNumber(sockUserId) {
  if (!sockUserId) return null;
  const base = sockUserId.split(":")[0];
  return base.includes("@") ? base.split("@")[0] : base;
}
function getBotJid(sockUserId) {
  const num = getBotNumber(sockUserId);
  return num ? `${num}@s.whatsapp.net` : null;
}

// src/auth/index.ts
async function requestPairingCode(sock, phone, _opts = {}) {
  const digits = String(phone).replace(/\D/g, "");
  if (digits.length < 10) throw new Error(`Invalid phone for pairing: ${phone}`);
  const code = await sock.requestPairingCode(digits);
  if (!code) throw new Error("Baileys returned an empty pairing code");
  return code;
}
function formatPairingCode(code) {
  const clean = code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}
function printQrHint(qr) {
  if (!qr) {
    console.log("[waplus] Waiting for QR\u2026 listen to connection.update { qr } and render it with qrcode-terminal.");
    return;
  }
  console.log(`[waplus] QR received (${qr.length} chars). Render it with:
  npx qrcode-terminal or printQRInTerminal: true`);
}

// src/text/index.ts
function bold(text) {
  return `*${text}*`;
}
function italic(text) {
  return `_${text}_`;
}
function strike(text) {
  return `~${text}~`;
}
function mono(text) {
  return `\`${text}\``;
}
function codeBlock(text, language = "") {
  return `\`\`\`${language}
${text}
\`\`\``;
}
function quote(text) {
  return text.split("\n").map((line) => `> ${line}`).join("\n");
}
function card(fields, title) {
  const lines = [];
  if (title) lines.push(bold(title), "");
  for (const [key, value] of Object.entries(fields)) {
    if (value === null || value === void 0) continue;
    lines.push(`${bold(key)}: ${value}`);
  }
  return lines.join("\n");
}
function numberedList(items) {
  return items.map((item, i) => `${i + 1}. ${item}`).join("\n");
}
function bulletList(items) {
  return items.map((item) => `\u2022 ${item}`).join("\n");
}
function progressBar(current, total, width = 10) {
  const ratio = total <= 0 ? 0 : Math.min(1, Math.max(0, current / total));
  const filled = Math.round(ratio * width);
  const empty = width - filled;
  const percent = Math.round(ratio * 100);
  return `${"\u2588".repeat(filled)}${"\u2591".repeat(empty)} ${percent}%`;
}
function mentionTag(jidOrNumber) {
  const num = String(jidOrNumber).replace(/@.*/, "").replace(/\D/g, "");
  return `@${num}`;
}
function header(title, char = "\u2550") {
  return `${bold(title)}
${char.repeat(Math.min(24, Math.max(8, title.length + 4)))}`;
}
function divider(char = "\u2500", width = 20) {
  return char.repeat(width);
}
function table(rows, opts = {}) {
  const pad = opts.padding ?? 2;
  const widths = [];
  for (const row of rows) row.forEach((cell, i) => widths[i] = Math.max(widths[i] || 0, cell.length));
  return ["```", ...rows.map((row) => row.map((cell, i) => cell.padEnd(widths[i])).join(" ".repeat(pad))), "```"].join("\n");
}
function menu(title, sections, footer) {
  const lines = [bold(title), ""];
  for (const [name, cmds] of Object.entries(sections)) {
    lines.push(`*${name}*`);
    for (const c of cmds) lines.push(`\u2022 ${c}`);
    lines.push("");
  }
  if (footer) lines.push(`_${footer}_`);
  return lines.join("\n").trim();
}
function escape(text) {
  return text.replace(/([*_~`>])/g, "\\$1");
}
function excerpt(text, max = 200) {
  return text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "\u2026";
}
function smallCaps(text) {
  const map = {
    a: "\u1D00",
    b: "\u0299",
    c: "\u1D04",
    d: "\u1D05",
    e: "\u1D07",
    f: "\uA730",
    g: "\u0262",
    h: "\u029C",
    i: "\u026A",
    j: "\u1D0A",
    k: "\u1D0B",
    l: "\u029F",
    m: "\u1D0D",
    n: "\u0274",
    o: "\u1D0F",
    p: "\u1D18",
    q: "\u01EB",
    r: "\u0280",
    s: "\uA731",
    t: "\u1D1B",
    u: "\u1D1C",
    v: "\u1D20",
    w: "\u1D21",
    x: "x",
    y: "\u028F",
    z: "\u1D22"
  };
  return text.toLowerCase().split("").map((c) => map[c] || c).join("");
}

// src/api/index.ts
var ApiError = class extends Error {
  constructor(message, status, body) {
    super(message);
    this.status = status;
    this.body = body;
    this.name = "ApiError";
  }
  status;
  body;
};
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function isRetryable(status) {
  return status === 408 || status === 425 || status === 429 || status >= 500;
}
async function request(url, options = {}) {
  const { timeoutMs = 15e3, retries = 2, retryDelayMs = 350, signal, ...init } = options;
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onAbort = () => controller.abort();
    signal?.addEventListener("abort", onAbort, { once: true });
    try {
      const response = await fetch(url, { ...init, signal: controller.signal });
      const contentType = response.headers.get("content-type") || "";
      const body = contentType.includes("json") ? await response.json().catch(() => void 0) : await response.text().catch(() => void 0);
      if (!response.ok) {
        if (attempt < retries && isRetryable(response.status)) {
          await wait(retryDelayMs * 2 ** attempt);
          continue;
        }
        throw new ApiError(`Request failed with ${response.status}`, response.status, body);
      }
      return body;
    } catch (error) {
      lastError = error;
      if (attempt >= retries || error instanceof ApiError && !isRetryable(error.status)) {
        throw error;
      }
      await wait(retryDelayMs * 2 ** attempt);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Request failed");
}
function createApiClient(options = {}) {
  const baseUrl = options.baseUrl?.replace(/\/$/, "");
  return {
    request(path, requestOptions = {}) {
      const url = path.startsWith("http") ? path : `${baseUrl || ""}/${path.replace(/^\//, "")}`;
      const headers = new Headers(options.headers);
      new Headers(requestOptions.headers).forEach((value, key) => headers.set(key, value));
      return request(url, {
        ...requestOptions,
        headers,
        timeoutMs: requestOptions.timeoutMs ?? options.timeoutMs,
        retries: requestOptions.retries ?? options.retries
      });
    },
    get(path, requestOptions) {
      return this.request(path, { ...requestOptions, method: "GET" });
    },
    post(path, body, requestOptions = {}) {
      const headers = new Headers(requestOptions.headers);
      if (!headers.has("content-type")) headers.set("content-type", "application/json");
      return this.request(path, {
        ...requestOptions,
        method: "POST",
        headers,
        body: JSON.stringify(body)
      });
    }
  };
}

// src/scrapers/index.ts
var import_promises5 = require("dns/promises");
var import_node_net = require("net");
var isPrivateIpv4 = (ip) => {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true;
  const [a, b, c] = parts;
  return a === 0 || a === 10 || a === 127 || a >= 224 || a === 100 && b >= 64 && b <= 127 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && (b === 0 || b === 168) || a === 192 && b === 88 && c === 99 || a === 198 && (b === 18 || b === 19 || b === 51 && c === 100) || a === 203 && b === 0 && c === 113;
};
var isPrivateIp = (ip) => {
  const version = (0, import_node_net.isIP)(ip);
  if (version === 4) return isPrivateIpv4(ip);
  if (version !== 6) return true;
  const normalized = ip.toLowerCase().split("%")[0];
  if (normalized.startsWith("::ffff:") || normalized === "::" || normalized === "::1") return true;
  const first = Number.parseInt(normalized.split(":")[0] || "0", 16);
  return first < 8192 || first > 16383 || normalized.startsWith("2001:db8:");
};
async function validateScrapeUrl(input) {
  const url = input instanceof URL ? new URL(input.toString()) : new URL(input);
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new TypeError("Only http(s) URLs can be scraped");
  if (url.username || url.password) throw new TypeError("Scrape URLs must not contain embedded credentials");
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase().replace(/\.$/, "");
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new TypeError("Local and private network destinations are not allowed");
  }
  if ((0, import_node_net.isIP)(host)) {
    if (isPrivateIp(host)) throw new TypeError("Private or reserved IP destinations are not allowed");
  } else {
    const records = await (0, import_promises5.lookup)(host, { all: true, verbatim: true });
    if (!records.length || records.some((record) => isPrivateIp(record.address))) {
      throw new TypeError("Host resolves to a private or reserved IP address");
    }
  }
  return url;
}
var abortable = (work, signal) => new Promise((resolve, reject) => {
  let settled = false;
  const cleanup = () => signal.removeEventListener("abort", onAbort);
  const onAbort = () => {
    if (settled) return;
    settled = true;
    cleanup();
    reject(signal.reason ?? new Error("Scraper request aborted"));
  };
  if (signal.aborted) {
    onAbort();
    return;
  }
  signal.addEventListener("abort", onAbort, { once: true });
  work.then((value) => {
    if (settled) return;
    settled = true;
    cleanup();
    resolve(value);
  }, (error) => {
    if (settled) return;
    settled = true;
    cleanup();
    reject(error);
  });
});
var decode = (value) => value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x27;/g, "'").replace(/&#x2F;/g, "/");
var meta = (html, key) => {
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']*)["'][^>]*>|<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${key}["'][^>]*>`,
    "i"
  );
  const match = html.match(pattern);
  return match ? decode(match[1] || match[2]) : void 0;
};
var stripTags = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ").replace(/\n\s*\n\s*\n+/g, "\n\n").trim();
async function fetchText(url, options) {
  const controller = new AbortController();
  const relayAbort = () => controller.abort(options.signal?.reason);
  if (options.signal?.aborted) relayAbort();
  else options.signal?.addEventListener("abort", relayAbort, { once: true });
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 12e3);
  try {
    let current = url;
    const credentialOrigin = new URL(url).origin;
    const maxRedirects = Math.max(0, Math.min(10, options.maxRedirects ?? 5));
    let response;
    for (let redirects = 0; redirects <= maxRedirects; redirects++) {
      const safeUrl = await abortable(validateScrapeUrl(current), controller.signal);
      const headers = {
        "user-agent": "waplus/0.30 (+https://github.com/musteqeem/waplus)",
        accept: "text/html,application/json;q=0.9,*/*;q=0.1",
        ...options.headers
      };
      if (safeUrl.origin !== credentialOrigin) {
        for (const name of Object.keys(headers)) {
          if (["authorization", "cookie", "proxy-authorization"].includes(name.toLowerCase())) delete headers[name];
        }
      }
      response = await fetch(safeUrl, { headers, signal: controller.signal, redirect: "manual" });
      if (![301, 302, 303, 307, 308].includes(response.status)) break;
      const location = response.headers.get("location");
      if (!location) break;
      if (redirects === maxRedirects) throw new Error("Scraped response exceeded redirect limit");
      const next = new URL(location, safeUrl);
      current = next.toString();
      await response.body?.cancel().catch(() => void 0);
    }
    if (!response) throw new Error("Scrape failed before receiving a response");
    if (!response.ok) throw new Error(`Scrape failed with ${response.status} for ${current}`);
    const limit = Math.max(1, options.maxBytes ?? 2 * 1024 * 1024);
    const chunks = [];
    let total = 0;
    if (response.body) {
      const reader = response.body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          total += value.byteLength;
          if (total > limit) {
            await reader.cancel().catch(() => void 0);
            throw new Error("Scraped response exceeds byte limit");
          }
          chunks.push(Buffer.from(value));
        }
      } finally {
        reader.releaseLock();
      }
    }
    const text = Buffer.concat(chunks).toString("utf8");
    return { response, text };
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", relayAbort);
  }
}
async function scrapeOpenGraph(url, options = {}) {
  const parsed = new URL(url);
  const { text } = await fetchText(parsed.toString(), options);
  const title = meta(text, "og:title") || text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  return {
    url: parsed.toString(),
    title: title ? decode(title) : void 0,
    description: meta(text, "og:description") || meta(text, "description"),
    image: meta(text, "og:image"),
    siteName: meta(text, "og:site_name") || parsed.hostname,
    author: meta(text, "author") || meta(text, "article:author"),
    type: meta(text, "og:type"),
    publishedTime: meta(text, "article:published_time"),
    favicon: new URL("/favicon.ico", parsed).toString()
  };
}
function extractUrls(text) {
  return [...new Set(text.match(/https?:\/\/[^\s<>"']+/gi) || [])];
}
async function scrapeJson(url, options = {}) {
  const { response, text } = await fetchText(url, options);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("json")) throw new Error("Response is not JSON");
  return JSON.parse(text);
}
async function scrapeMetaTags(url, options = {}) {
  const { text } = await fetchText(url, options);
  const out = {};
  const re = /<meta[^>]+(?:property|name)=["']([^"']+)["'][^>]+content=["']([^"']*)["'][^>]*>|<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']([^"']+)["'][^>]*>/gi;
  let m;
  while (m = re.exec(text)) {
    const key = m[1] || m[4];
    const val = m[2] || m[3];
    if (key && val && !(key in out)) out[key] = decode(val);
  }
  const title = text.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  if (title) out["title"] = decode(title);
  return out;
}
async function scrapeArticle(url, options = {}) {
  const preview = await scrapeOpenGraph(url, options);
  const { text: html } = await fetchText(url, options);
  const articleHtml = html.match(/<article[\s\S]*?>([\s\S]*?)<\/article>/i)?.[1] || html.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i)?.[1] || html;
  const rawParas = [...articleHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => stripTags(m[1]).trim()).filter((p) => p.length > 40).slice(0, 30);
  return {
    url: preview.url,
    title: preview.title,
    author: preview.author,
    description: preview.description,
    image: preview.image,
    publishedTime: preview.publishedTime,
    siteName: preview.siteName,
    paragraphs: rawParas,
    text: rawParas.join("\n\n")
  };
}
async function scrapeImages(url, options = {}) {
  const parsed = new URL(url);
  const { text } = await fetchText(parsed.toString(), options);
  const found = [];
  const og = meta(text, "og:image");
  if (og) found.push(og);
  for (const m of text.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
    try {
      found.push(new URL(m[1], parsed).toString());
    } catch {
    }
  }
  return [...new Set(found)].slice(0, 50);
}
async function scrapeLinks(url, options = {}) {
  const parsed = new URL(url);
  const { text } = await fetchText(parsed.toString(), options);
  const out = [];
  for (const m of text.matchAll(/<a[^>]+href=["'](https?:\/\/[^"']+)["']/gi)) out.push(m[1]);
  return [...new Set(out)].slice(0, 200);
}
async function resolveShortUrl(url, options = {}) {
  const controller = new AbortController();
  const relayAbort = () => controller.abort(options.signal?.reason);
  if (options.signal?.aborted) relayAbort();
  else options.signal?.addEventListener("abort", relayAbort, { once: true });
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 12e3);
  try {
    let current = url;
    const maxRedirects = Math.max(0, Math.min(10, options.maxRedirects ?? 5));
    for (let redirects = 0; redirects <= maxRedirects; redirects++) {
      const safeUrl = await abortable(validateScrapeUrl(current), controller.signal);
      const res = await fetch(safeUrl, { method: "HEAD", redirect: "manual", signal: controller.signal });
      const location = res.headers.get("location");
      if (![301, 302, 303, 307, 308].includes(res.status) || !location) return safeUrl.toString();
      await res.body?.cancel().catch(() => void 0);
      if (redirects === maxRedirects) throw new Error("Short URL exceeded redirect limit");
      current = new URL(location, safeUrl).toString();
    }
    return current;
  } catch (error) {
    throw error;
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener("abort", relayAbort);
  }
}
function detectPlatform(url) {
  const h = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  const isHost = (domain) => h === domain || h.endsWith(`.${domain}`);
  if (isHost("youtube.com") || h === "youtu.be") return "youtube";
  if (isHost("tiktok.com")) return "tiktok";
  if (isHost("instagram.com")) return "instagram";
  if (isHost("twitter.com") || isHost("x.com")) return "x";
  return "unknown";
}
function youtubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split(/[?/]/)[0] || null;
    return u.searchParams.get("v") || u.pathname.split("/").filter(Boolean).pop() || null;
  } catch {
    return null;
  }
}
async function scrapeYouTube(url, options = {}) {
  const id = youtubeId(url);
  try {
    const data = await scrapeJson(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
      options
    );
    return {
      url,
      videoId: id,
      title: data.title,
      author: data.author_name,
      thumbnail: data.thumbnail_url,
      embedUrl: id ? `https://www.youtube.com/embed/${id}` : void 0
    };
  } catch {
    const og = await scrapeOpenGraph(url, options).catch(() => void 0);
    return {
      url,
      videoId: id,
      title: og?.title,
      author: og?.author ?? og?.siteName,
      thumbnail: og?.image,
      embedUrl: id ? `https://www.youtube.com/embed/${id}` : void 0
    };
  }
}
async function scrapeTikTok(url, options = {}) {
  const match = url.match(/\/video\/(\d+)/);
  const videoId = match?.[1] || null;
  let title;
  let author;
  let thumbnail;
  try {
    const data = await scrapeJson(
      `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`,
      options
    );
    title = data.title;
    author = data.author_name;
    thumbnail = data.thumbnail_url;
  } catch {
    const og = await scrapeOpenGraph(url, options).catch(() => void 0);
    title = og?.title;
    author = og?.siteName;
    thumbnail = og?.image;
  }
  return {
    url,
    videoId,
    title,
    author,
    thumbnail,
    embedUrl: videoId ? `https://www.tiktok.com/embed/v2/${videoId}` : void 0,
    noWatermarkCandidates: []
  };
}
async function scrapeSocialPost(url, options = {}) {
  const platform = detectPlatform(url);
  const og = await scrapeOpenGraph(url, options).catch(() => ({ url }));
  const id = url.match(/\/(p|reel|reels|tv|status|x\/status)\/([^/?#]+)/)?.[2] || url.match(/\/video\/(\d+)/)?.[1] || youtubeId(url);
  return { platform, url, id: id || null, title: og.title, author: og.author ?? og.siteName, thumbnail: og.image };
}
async function scrapeGitHubUser(username, options = {}) {
  return scrapeJson(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    ...options,
    headers: { accept: "application/vnd.github+json", "user-agent": "waplus/0.2", ...options.headers }
  });
}
async function scrapeGitHubRepo(owner, repo, options = {}) {
  return scrapeJson(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    { ...options, headers: { accept: "application/vnd.github+json", "user-agent": "waplus/0.2", ...options.headers } }
  );
}
async function scrapeNpm(pkg, options = {}) {
  const data = await scrapeJson(`https://registry.npmjs.org/${encodeURIComponent(pkg)}/latest`, options);
  return {
    name: data.name,
    version: data.version,
    description: data.description,
    homepage: data.homepage,
    license: data.license,
    ...data
  };
}
function previewCard(preview, opts = {}) {
  const lines = [];
  if (preview.title) lines.push(`*${preview.title}*`, "");
  if (preview.description) lines.push(preview.description.length > 300 ? preview.description.slice(0, 297) + "\u2026" : preview.description, "");
  if (preview.siteName) lines.push(`\u{1F310} ${preview.siteName}`);
  if (preview.author) lines.push(`\u270D\uFE0F ${preview.author}`);
  if (preview.publishedTime) lines.push(`\u{1F5D3}\uFE0F ${preview.publishedTime.slice(0, 10)}`);
  lines.push(`\u{1F517} ${preview.url}`);
  if (opts.showFavicon && preview.favicon) lines.push(`\u{1F5BC}\uFE0F ${preview.favicon}`);
  return lines.join("\n").trim();
}
async function scrapePreviewCard(url, options = {}) {
  try {
    return previewCard(await scrapeOpenGraph(url, options));
  } catch (e) {
    return `\u{1F517} ${url}
_(preview unavailable: ${e.message})_`;
  }
}

// src/scrapers/hub.ts
var ScraperHubError = class extends Error {
  code;
  providerId;
  cause;
  constructor(code, message, options = {}) {
    super(message);
    this.name = "ScraperHubError";
    this.code = code;
    this.providerId = options.providerId;
    this.cause = options.cause;
  }
};
var makeId = () => `wh_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
function createScraperHub(options = {}) {
  const concurrency = Math.max(1, Math.floor(options.concurrency ?? 4));
  const timeoutMs = Math.max(1, Math.floor(options.timeoutMs ?? 15e3));
  const cacheTtlMs = Math.max(0, Math.floor(options.cacheTtlMs ?? 0));
  const cacheMaxEntries = Math.max(1, Math.floor(options.cacheMaxEntries ?? 128));
  const plugins = /* @__PURE__ */ new Map();
  const cache = /* @__PURE__ */ new Map();
  let active = 0;
  const waiters = [];
  const emit = (event) => {
    try {
      options.onEvent?.(event);
    } catch {
    }
  };
  const release = () => {
    const next = waiters.shift();
    if (next) next();
    else active = Math.max(0, active - 1);
  };
  const acquire = async (signal) => {
    if (signal.aborted) throw new ScraperHubError("ABORTED", "Scraper call was cancelled");
    if (active < concurrency) {
      active++;
      return;
    }
    await new Promise((resolve, reject) => {
      const wake = () => {
        cleanup();
        resolve();
      };
      const abort = () => {
        cleanup();
        reject(new ScraperHubError("ABORTED", "Scraper call was cancelled"));
      };
      const cleanup = () => {
        signal.removeEventListener("abort", abort);
        const index = waiters.indexOf(wake);
        if (index >= 0) waiters.splice(index, 1);
      };
      waiters.push(wake);
      signal.addEventListener("abort", abort, { once: true });
    });
    if (signal.aborted) {
      release();
      throw new ScraperHubError("ABORTED", "Scraper call was cancelled");
    }
  };
  const register = (plugin) => {
    const id = plugin?.descriptor?.id;
    if (!id || !/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(id)) {
      throw new TypeError("Scraper descriptor id must be 1\u201364 letters, numbers, dots, underscores, or hyphens");
    }
    if (typeof plugin.run !== "function") throw new TypeError(`Scraper plugin "${id}" must provide run()`);
    if (plugins.has(id)) throw new ScraperHubError("DUPLICATE_PROVIDER", `Scraper provider "${id}" is already registered`, { providerId: id });
    plugins.set(id, plugin);
    return () => {
      plugins.delete(id);
    };
  };
  const list = () => [...plugins.values()].map((plugin) => ({ ...plugin.descriptor }));
  const run = async (providerId, input, runOptions = {}) => {
    const requestId = makeId();
    const startedAt = Date.now();
    const plugin = plugins.get(providerId);
    if (!plugin) {
      const error = new ScraperHubError("UNKNOWN_PROVIDER", `Unknown scraper provider "${providerId}"`, { providerId });
      return { ok: false, providerId, requestId, error, elapsedMs: Date.now() - startedAt };
    }
    if (!plugin.descriptor.available) {
      const error = new ScraperHubError("UNAVAILABLE", `Scraper provider "${providerId}" is catalogued but has no bundled implementation`, { providerId });
      return { ok: false, providerId, requestId, error, elapsedMs: Date.now() - startedAt };
    }
    const cacheKey = cacheTtlMs > 0 && runOptions.cacheKey ? `${providerId}:${runOptions.cacheKey}` : void 0;
    if (cacheKey) {
      const entry = cache.get(cacheKey);
      if (entry && entry.expiresAt > Date.now()) {
        cache.delete(cacheKey);
        cache.set(cacheKey, entry);
        return { ok: true, providerId, requestId, value: entry.value, elapsedMs: Date.now() - startedAt, cached: true };
      }
      if (entry) cache.delete(cacheKey);
    }
    const controller = new AbortController();
    const relayAbort = () => controller.abort(runOptions.signal?.reason);
    if (runOptions.signal?.aborted) relayAbort();
    else runOptions.signal?.addEventListener("abort", relayAbort, { once: true });
    const timer = setTimeout(() => controller.abort(new Error("timeout")), timeoutMs);
    let acquired = false;
    emit({ type: "start", providerId, requestId });
    try {
      await acquire(controller.signal);
      acquired = true;
      const context = {
        signal: controller.signal,
        requestId,
        startedAt,
        emit: (event) => emit({ ...event, providerId, requestId })
      };
      let onAbort;
      const aborted = new Promise((_, reject) => {
        onAbort = () => reject(controller.signal.reason ?? new Error("aborted"));
        if (controller.signal.aborted) onAbort();
        else controller.signal.addEventListener("abort", onAbort, { once: true });
      });
      const task = Promise.resolve().then(() => plugin.run(input, context));
      let value;
      try {
        value = await Promise.race([task, aborted]);
      } finally {
        if (onAbort) controller.signal.removeEventListener("abort", onAbort);
      }
      if (controller.signal.aborted) throw controller.signal.reason ?? new Error("aborted");
      if (cacheKey) {
        cache.set(cacheKey, { expiresAt: Date.now() + cacheTtlMs, value });
        while (cache.size > cacheMaxEntries) cache.delete(cache.keys().next().value);
      }
      const elapsedMs = Date.now() - startedAt;
      emit({ type: "success", providerId, requestId, elapsedMs });
      return { ok: true, providerId, requestId, value, elapsedMs, cached: false };
    } catch (cause) {
      const timedOut = controller.signal.aborted && controller.signal.reason instanceof Error && controller.signal.reason.message === "timeout";
      const aborted = controller.signal.aborted && !timedOut;
      const error = new ScraperHubError(timedOut ? "TIMEOUT" : aborted ? "ABORTED" : "PROVIDER_ERROR", timedOut ? `Scraper provider "${providerId}" timed out` : aborted ? `Scraper provider "${providerId}" was cancelled` : `Scraper provider "${providerId}" failed`, { providerId, cause });
      const elapsedMs = Date.now() - startedAt;
      emit({ type: aborted ? "cancelled" : "error", providerId, requestId, elapsedMs, errorCode: error.code });
      return { ok: false, providerId, requestId, error, elapsedMs };
    } finally {
      clearTimeout(timer);
      runOptions.signal?.removeEventListener("abort", relayAbort);
      if (acquired) release();
    }
  };
  const runMany = async (calls, batchOptions = {}) => Promise.all(calls.map((call2) => run(call2.providerId, call2.input, {
    ...call2.options,
    signal: call2.options?.signal ?? batchOptions.signal
  })));
  return { register, list, run, runMany, clearCache: () => cache.clear(), get size() {
    return plugins.size;
  } };
}

// src/scrapers/catalog.ts
var supplied = [
  ["aio", "video", "All-in-one public video-link resolver", "high", "aio.js", "Third-party resolver; verify rights and provider terms."],
  ["dafont", "search", "Font catalog search", "moderate", "dafont.js", "Site markup may change; respect the site terms."],
  ["dailymotion", "video", "Dailymotion public link metadata and media resolver", "high", "dailymotion.js", "Unofficial third-party download service."],
  ["douyin", "video", "Douyin public video-link resolver", "high", "douyin.js", "Unofficial third-party resolver."],
  ["dramabox", "search", "DramaBox public catalog search", "moderate", "dramabox.js", "Use only public catalog data."],
  ["facebook", "social", "Facebook public-link metadata/download resolver", "high", "fbdown.js", "Third-party resolver; only process content you may access."],
  ["feelbetter", "ai", "Text assistant API adapter", "unreviewed", "feeb.js", "Unverified third-party service and protocol."],
  ["gemini", "ai", "Gemini web-client adapter", "high", "gemini.js", "Unofficial web endpoint; not an official Google API client."],
  ["gemini-vision", "ai", "Image-input assistant adapter", "high", "geminiVision.js", "Unofficial adapter; verify provider terms and data handling."],
  ["google-search", "search", "Public web-search/RSS results adapter", "moderate", "google.js", "Respect robots, rate limits, and applicable terms."],
  ["gpt5", "ai", "Chat-completions proxy adapter", "unreviewed", "gpt5.js", "Uses a third-party service; not an OpenAI SDK."],
  ["gpt52", "ai", "Anonymous/chat web-client adapter", "high", "gpt52.js", "Contains challenge-token emulation; excluded pending review."],
  ["gsmarena", "search", "Public device specification lookup", "moderate", "gsmarena.js", "Requires gsmarena-api; confirm upstream license."],
  ["image-upscale-hd", "image", "Image enhancement provider adapter", "moderate", "hd.js", "Uploads input media to a third-party endpoint."],
  ["video-enhance", "video", "Video enhancement provider adapter", "moderate", "hdvid.js", "Uploads input media to a third-party endpoint."],
  ["video-enhance-alt", "video", "Alternative video enhancement provider adapter", "moderate", "hdvid2.js", "Uploads input media; inspect host and retention terms."],
  ["hok-info", "games", "Honor of Kings public wiki lookup", "low", "hokinfo.js", "Public-page extraction only."],
  ["instagram", "social", "Instagram public-link metadata/resolver", "high", "ig.js", "Third-party resolver; no private/login-walled access."],
  ["image-to-image", "image", "Image-to-image generation adapter", "moderate", "img2img.js", "Uploads an image to third-party hosts."],
  ["imgdrop", "image", "Image upload adapter", "high", "imgdrop.js", "Contains challenge-cookie handling; excluded pending review."],
  ["image-upscale", "image", "Image upscaling adapter", "moderate", "imglarger.js", "Uploads input media to a third-party endpoint."],
  ["konachan", "search", "Public image board search", "moderate", "konachan.js", "May return adult content; enforce application-side content policy."],
  ["kusonime", "search", "Anime catalog search and episode listing", "moderate", "kusonime.js", "Catalog/source availability and rights vary by region."],
  ["likee", "social", "Likee public-link resolver", "high", "likee.js", "Unofficial third-party resolver."],
  ["logic-bell", "ai", "Logic Bell chat API adapter", "unreviewed", "logic-bell.js", "Needs an API key; do not log credentials."],
  ["random-image-score", "utility", "Random humorous name-based score with a themed GIF", "low", "lufemboy.js", "The result is random and should not be presented as a real or objective assessment."],
  ["media-convert", "file", "Media conversion and download helper", "high", "mconverter.js", "Uploads input files; check terms, retention, and file-size limits."],
  ["mediafire", "file", "Public MediaFire link metadata resolver", "high", "mediafire.js", "Only resolve links the caller is authorized to access."],
  ["pinterest", "social", "Pinterest public-link resolver", "high", "pindl.js", "Third-party resolver; only process authorized public content."],
  ["qwen3", "ai", "Qwen chat API adapter", "unreviewed", "qwen3.js", "Uses a third-party service; not an official SDK."],
  ["reddit", "social", "Reddit public media-link helper", "high", "reddit.js", "Follow Reddit API and content terms; no private communities."],
  ["rednote", "social", "RedNote public-link resolver", "high", "rednote.js", "Unofficial third-party resolver."],
  ["instagram-reels", "social", "Instagram Reels public-link resolver", "high", "reelsvideo.js", "Third-party resolver; no private/login-walled access."],
  ["remove-background", "image", "Background-removal service adapter", "moderate", "removebackground.js", "Uploads input media to a third-party endpoint."],
  ["seaart", "image", "Image generation/enhancement provider adapter", "moderate", "seaart.js", "Uploads media; verify provider policy and data handling."],
  ["sfile", "file", "Sfile public-link resolver", "high", "sfiledl.js", "Only resolve links the caller is authorized to access."],
  ["soundcloud-search", "audio", "SoundCloud public-track search", "moderate", "soundcloud.js", "Use official APIs where available."],
  ["soundcloud-download", "audio", "SoundCloud link conversion helper", "high", "soundclouddl.js", "Conversion service; respect creator rights and provider terms."],
  ["spotify", "audio", "Spotify public-track metadata/resolver", "high", "spotify.js", "Do not redistribute or bypass access controls on copyrighted audio."],
  ["temporary-mail", "utility", "Temporary mailbox API helper", "high", "tempmail.js", "Privacy-sensitive; do not use for account abuse or verification bypass."],
  ["terabox", "file", "Public TeraBox share-link resolver", "high", "terabox.js", "Only resolve links the caller is authorized to access."],
  ["tiktok", "social", "TikTok public-link metadata/resolver", "high", "tiktok.js", "Third-party service; no private/login-walled access."],
  ["tiktok-search", "social", "TikTok public search results adapter", "high", "tiktoksearch.js", "Unofficial search endpoint; respect platform terms."],
  ["topmedia", "file", "Topmedia file-link helper", "unreviewed", "topmedia.js", "Protocol and service behavior need review."],
  ["x-twitter", "social", "X public-link media resolver", "high", "twitter.js", "Contains third-party services and token-shaped data."],
  ["text-to-image", "ai", "Text-to-image generation adapter", "moderate", "txt2img.js", "Review provider content rules and data handling."],
  ["text-to-image-alt", "ai", "Alternative text-to-image adapter", "moderate", "txt2img2.js", "Review provider content rules and data handling."],
  ["unlimited-ai", "ai", "Chat assistant adapter", "unreviewed", "unlimitedai.js", "Unofficial web endpoint and session behavior."],
  ["image-upscaler", "image", "Image upscaling service adapter", "moderate", "upscaler.js", "Uploads input media to a third-party endpoint."],
  ["videy", "video", "Videy public-link/upload helper", "high", "videy.js", "Review upload destination and acceptable-use policy."],
  ["wallpaper-search", "search", "Wallpaper search results", "moderate", "wallpapersearch.js", "Respect site terms and image licensing."],
  ["wink", "image", "Wink media enhancement adapter", "high", "wink.js", "Uploads media and manages service cookies; excluded pending review."],
  ["wuthering-waves-character", "games", "Wuthering Waves public wiki character lookup", "low", "wwchar.js", "Public-page extraction only."],
  ["youtube", "video", "YouTube public link metadata/media resolver", "high", "youtube.js", "Use official oEmbed/API for metadata; do not bypass access controls."],
  ["youtube-alt", "video", "Alternative YouTube link resolver", "high", "yt.js", "Third-party download service; rights and reliability vary."],
  ["youtube-download", "video", "YouTube download helper", "high", "ytdl.js", "Uses child_process; excluded from the published runtime."]
];
var suppliedScraperCatalog = Object.freeze(supplied.map(
  ([id, category, description, risk, sourceFile, notes]) => Object.freeze({
    id,
    category,
    description,
    risk,
    available: false,
    sourceFile,
    notes
  })
));
var builtInScraperCatalog = Object.freeze([
  { id: "open-graph", category: "social", description: "Open Graph link preview extraction", risk: "low", available: true },
  { id: "json", category: "utility", description: "Bounded JSON endpoint reader", risk: "low", available: true },
  { id: "article", category: "search", description: "Lightweight article text extraction", risk: "low", available: true },
  { id: "images", category: "search", description: "Image URL extraction from public pages", risk: "low", available: true },
  { id: "links", category: "search", description: "Outbound link extraction from public pages", risk: "low", available: true },
  { id: "youtube-oembed", category: "video", description: "YouTube oEmbed metadata (official public endpoint)", risk: "low", available: true },
  { id: "tiktok-oembed", category: "social", description: "TikTok oEmbed metadata (public endpoint)", risk: "low", available: true },
  { id: "github-user", category: "search", description: "Public GitHub user metadata", risk: "low", available: true },
  { id: "github-repo", category: "search", description: "Public GitHub repository metadata", risk: "low", available: true },
  { id: "npm-package", category: "search", description: "Public npm registry package metadata", risk: "low", available: true }
]);

// src/scrapers/wa-hub.ts
var asRecord = (input) => {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Scraper input must be an object");
  return input;
};
var urlInput = (input, context) => {
  const record = typeof input === "string" ? { url: input } : asRecord(input);
  if (typeof record.url !== "string") throw new TypeError("Scraper input requires a url string");
  return { url: record.url, options: { ...record.options ?? {}, signal: context.signal } };
};
var optionsInput = (record, context) => ({ ...record.options ?? {}, signal: context.signal });
function createWaPlusScraperHub(options = {}) {
  const hub = createScraperHub(options);
  const builtins = [
    { descriptor: builtInScraperCatalog[0], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeOpenGraph(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[1], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeJson(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[2], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeArticle(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[3], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeImages(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[4], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeLinks(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[5], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeYouTube(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[6], run: (input, context) => {
      const v = urlInput(input, context);
      return scrapeTikTok(v.url, v.options);
    } },
    { descriptor: builtInScraperCatalog[7], run: (input, context) => {
      const v = asRecord(input);
      return scrapeGitHubUser(String(v.username ?? ""), optionsInput(v, context));
    } },
    { descriptor: builtInScraperCatalog[8], run: (input, context) => {
      const v = asRecord(input);
      return scrapeGitHubRepo(String(v.owner ?? ""), String(v.repo ?? ""), optionsInput(v, context));
    } },
    { descriptor: builtInScraperCatalog[9], run: (input, context) => {
      const v = asRecord(input);
      return scrapeNpm(String(v.name ?? ""), optionsInput(v, context));
    } }
  ];
  for (const plugin of builtins) hub.register(plugin);
  for (const descriptor of suppliedScraperCatalog) {
    hub.register({ descriptor, run: async () => void 0 });
  }
  return hub;
}

// src/cache/index.ts
var LruCache = class {
  map = /* @__PURE__ */ new Map();
  maxSize;
  ttlMs;
  constructor(options = {}) {
    this.maxSize = options.maxSize ?? 500;
    this.ttlMs = options.ttlMs ?? 5 * 60 * 1e3;
  }
  get(key) {
    const e = this.map.get(key);
    if (!e) return void 0;
    if (Date.now() - e.at > this.ttlMs) {
      this.map.delete(key);
      return void 0;
    }
    this.map.delete(key);
    this.map.set(key, e);
    return e.value;
  }
  set(key, value) {
    this.map.delete(key);
    this.map.set(key, { value, at: Date.now() });
    if (this.map.size > this.maxSize) {
      const first = this.map.keys().next().value;
      if (first) this.map.delete(first);
    }
  }
  has(key) {
    return this.get(key) !== void 0;
  }
  clear() {
    this.map.clear();
  }
  get size() {
    return this.map.size;
  }
  /** Get cached value or compute + store it. */
  async getOrFetch(key, fn) {
    const hit = this.get(key);
    if (hit !== void 0) return hit;
    const value = await fn();
    this.set(key, value);
    return value;
  }
};

// src/logger/index.ts
var ORDER = ["debug", "info", "warn", "error", "silent"];
function createLogger(level = "info", prefix = "waplus") {
  const enabled = (l) => ORDER.indexOf(l) >= ORDER.indexOf(level);
  const stamp = () => (/* @__PURE__ */ new Date()).toISOString().slice(11, 19);
  const fmt = (l, p) => `[${stamp()}][${p}][${l.toUpperCase()}]`;
  const mk = (l, fn) => (...a) => {
    if (enabled(l)) fn(fmt(l, prefix), ...a);
  };
  return {
    debug: mk("debug", console.debug),
    info: mk("info", console.log),
    warn: mk("warn", console.warn),
    error: mk("error", console.error),
    child: (p) => createLogger(level, `${prefix}:${p}`)
  };
}

// src/events/index.ts
var TypedEventBus = class {
  listeners = /* @__PURE__ */ new Map();
  on(event, listener) {
    const bucket = this.listeners.get(event) || /* @__PURE__ */ new Set();
    bucket.add(listener);
    this.listeners.set(event, bucket);
    return () => bucket.delete(listener);
  }
  off(event, listener) {
    this.listeners.get(event)?.delete(listener);
  }
  async emit(event, payload) {
    const bucket = this.listeners.get(event);
    if (!bucket) return;
    await Promise.all([...bucket].map((listener) => listener(payload)));
  }
  clear() {
    this.listeners.clear();
  }
};

// src/queue/index.ts
var DeliveryQueue = class {
  pending = [];
  active = 0;
  lastStarted = 0;
  concurrency;
  intervalMs;
  draining = false;
  constructor(options = {}) {
    this.concurrency = Math.max(1, options.concurrency ?? 2);
    this.intervalMs = Math.max(0, options.intervalMs ?? 0);
  }
  add(run) {
    return new Promise((resolve, reject) => {
      this.pending.push({
        run,
        resolve,
        reject
      });
      void this.drain();
    });
  }
  get size() {
    return this.pending.length;
  }
  get running() {
    return this.active;
  }
  async drain() {
    if (this.draining) return;
    this.draining = true;
    try {
      while (this.active < this.concurrency && this.pending.length > 0) {
        const wait2 = this.intervalMs - (Date.now() - this.lastStarted);
        if (wait2 > 0) {
          await new Promise((resolve) => setTimeout(resolve, wait2));
        }
        const job = this.pending.shift();
        if (!job) break;
        this.active++;
        this.lastStarted = Date.now();
        void (async () => {
          try {
            job.resolve(await job.run());
          } catch (error) {
            job.reject(error);
          } finally {
            this.active--;
            void this.drain();
          }
        })();
      }
    } finally {
      this.draining = false;
    }
  }
};

// src/utils/index.ts
function formatNaira(amount, options) {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  const decimals = options?.decimals ?? 0;
  const showSymbol = options?.symbol !== false;
  const formatted = new Intl.NumberFormat("en-NG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(num);
  return showSymbol ? `\u20A6${formatted}` : formatted;
}
function formatUSD(amount, options) {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  const decimals = options?.decimals ?? 2;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(num);
}
function pick(arr) {
  if (arr.length === 0) throw new Error("Cannot pick from empty array");
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}
async function retry(fn, options = {}) {
  const retries = options.retries ?? 3;
  const delayMs = options.delayMs ?? 1e3;
  const factor = options.factor ?? 2;
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, delayMs * Math.pow(factor, attempt)));
    }
  }
  throw lastError;
}
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
function uid(length = 12) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) result += chars[Math.floor(Math.random() * chars.length)];
  return result;
}
function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + "\u2026";
}
function timeAgo(date) {
  const diff = Date.now() - (date instanceof Date ? date.getTime() : date);
  const s = Math.floor(diff / 1e3);
  if (s < 5) return "just now";
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(date instanceof Date ? date : date).toLocaleDateString();
}
function formatDate(date = /* @__PURE__ */ new Date(), locale = "en-GB", opts = {}) {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", ...opts }).format(date instanceof Date ? date : new Date(date));
}
function parseDuration(input) {
  const m = input.trim().toLowerCase().match(/^(\d+)\s*(ms|s|m|h|d)?$/);
  if (!m) throw new Error(`Invalid duration: ${input}`);
  const n = Number(m[1]);
  switch (m[2] || "s") {
    case "ms":
      return n;
    case "m":
      return n * 6e4;
    case "h":
      return n * 36e5;
    case "d":
      return n * 864e5;
    default:
      return n * 1e3;
  }
}
function formatDuration(ms) {
  const s = Math.floor(ms / 1e3);
  const parts = [];
  const h = Math.floor(s / 3600);
  const m = Math.floor(s % 3600 / 60);
  const sec = s % 60;
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  if (sec || parts.length === 0) parts.push(`${sec}s`);
  return parts.join(" ");
}
function capitalize(text) {
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}
function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// src/providers/index.ts
var SUPPORTED_SOCKET_PACKAGES = [
  "@whiskeysockets/baileys",
  "@musteqeem/baileys",
  "plogme-baileys",
  "plogme",
  "@xadon/baileys",
  "xadon-baileys",
  "baileys"
];
function detectSocketProvider(sock) {
  if (!sock || typeof sock !== "object") return { id: "unknown" };
  const candidates = [
    sock?.providerId,
    sock?.provider,
    sock?.fork,
    sock?.brand,
    sock?.type,
    sock?.ev?._providerId,
    sock?.__provider
  ];
  const hay = candidates.filter((v) => typeof v === "string").map((v) => v.toLowerCase()).join(" | ");
  const has = (...needles) => needles.some((n) => hay.includes(n));
  if (has("musteqeem")) return { id: "musteqeem", hint: hay || void 0 };
  if (has("plogme")) return { id: "plogme", hint: hay || void 0 };
  if (has("xadon")) return { id: "xadon", hint: hay || void 0 };
  if (has("whiskeysocket")) return { id: "whiskeysockets", hint: hay || void 0 };
  if (sock.ev && typeof sock.ev?.on === "function" && typeof sock.sendMessage === "function") {
    return { id: "unknown", hint: "standard-baileys-surface" };
  }
  return { id: "unknown" };
}
function isCompatibleSocket(sock) {
  return !!sock && typeof sock === "object" && !!sock.ev && typeof sock.ev?.on === "function" && typeof sock.sendMessage === "function";
}
function assertCompatibleSocket(sock, label = "socket") {
  if (!isCompatibleSocket(sock)) {
    throw new TypeError(
      `[waplus] ${label} is not a Baileys-compatible socket (expected ev.on + sendMessage; works with ${SUPPORTED_SOCKET_PACKAGES.slice(0, 4).join(", ")}, \u2026).`
    );
  }
}
async function resolveBaileysImport(preferred) {
  const order = [...preferred ?? [], ...SUPPORTED_SOCKET_PACKAGES.filter((p) => !(preferred ?? []).includes(p))];
  let lastError = null;
  for (const packageName of order) {
    try {
      const module2 = await import(packageName);
      const makeWASocket = module2.default ?? module2.makeWASocket;
      if (typeof makeWASocket !== "function") {
        lastError = new Error(`Package "${packageName}" did not export a socket factory`);
        continue;
      }
      return {
        packageName,
        module: module2,
        makeWASocket,
        useMultiFileAuthState: module2.useMultiFileAuthState,
        DisconnectReason: module2.DisconnectReason
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(
    `[waplus] No Baileys provider found. Install one of: ${SUPPORTED_SOCKET_PACKAGES.join(", ")}. Original error: ${lastError?.message ?? lastError}`
  );
}
var METHOD_ALIASES = {
  newsletterFollow: ["newsletterFollow", "followNewsletter", "followChannel", "newsletter_follow"],
  newsletterUnfollow: ["newsletterUnfollow", "unfollowNewsletter", "unfollowChannel"],
  fetchNewsletterMeta: ["newsletterMetadata", "fetchNewsletterMeta", "getNewsletterMeta", "newsletterFetchMetadata"],
  pairingCodeRequest: ["requestPairingCode", "requestPairing", "pairingCode"]
};
function probeSocketCapabilities(sock) {
  const has = (key) => typeof sock?.[key] === "function";
  const hasAny = (keys) => keys.some((k) => has(k));
  return {
    provider: detectSocketProvider(sock),
    hasSendMessage: has("sendMessage"),
    hasGroupMetadata: has("groupMetadata"),
    hasNewsletterFollow: hasAny(METHOD_ALIASES.newsletterFollow),
    hasNewsletterUnfollow: hasAny(METHOD_ALIASES.newsletterUnfollow),
    hasFetchNewsletterMeta: hasAny(METHOD_ALIASES.fetchNewsletterMeta),
    hasPairingCodeRequest: hasAny(METHOD_ALIASES.pairingCodeRequest),
    hasSendPresenceUpdate: has("sendPresenceUpdate"),
    hasChatModify: has("chatModify"),
    hasUpdateProfile: has("updateProfileName") || has("updateProfileStatus") || has("updateProfilePicture")
  };
}
async function callForkAlias(sock, aliases, ...args) {
  for (const name of aliases) {
    const fn = sock?.[name];
    if (typeof fn === "function") return fn.apply(sock, args);
  }
  throw new Error(`[waplus] None of these methods exist on this socket: ${aliases.join(", ")}`);
}
async function universalFollowNewsletter(sock, jid) {
  assertCompatibleSocket(sock);
  return callForkAlias(sock, METHOD_ALIASES.newsletterFollow, jid);
}
async function universalUnfollowNewsletter(sock, jid) {
  assertCompatibleSocket(sock);
  return callForkAlias(sock, METHOD_ALIASES.newsletterUnfollow, jid);
}
async function universalRequestPairingCode(sock, phoneNumber) {
  assertCompatibleSocket(sock);
  const digits = String(phoneNumber ?? "").replace(/\D/g, "");
  if (!digits) throw new TypeError("[waplus] phoneNumber is required for pairing code");
  return callForkAlias(sock, METHOD_ALIASES.pairingCodeRequest, digits);
}

// src/premium/index.ts
function buildAntiDeleteNotice(sender, deletedText, opts = {}) {
  const header2 = opts.header ?? "\u{1F5D1}\uFE0F *Anti-delete* \u2014 message was deleted";
  const body = deletedText?.trim() ? `
> ${deletedText.trim().slice(0, 1500)}` : "\n> (no text recovered)";
  return `${header2}
\u{1F464} @${sender.replace(/@.*$/, "")}${body}`;
}
function watchAntiDelete(sock, opts) {
  const handler = async (msg) => {
    try {
      const proto = msg?.message?.protocolMessage;
      if (!proto || proto.type !== 0) return;
      const key = proto.key;
      if (!key?.id || !key?.remoteJid) return;
      const text = opts.lookup(key.remoteJid, key.id);
      if (!text) return;
      const sender = key.participant || key.remoteJid;
      const notice = buildAntiDeleteNotice(sender, text, opts);
      const target3 = opts.forwardTo ?? key.remoteJid;
      const mentions = [sender];
      await sock.sendMessage(target3, { text: notice, mentions });
      opts.onRecovered?.({ chatJid: key.remoteJid, sender, text });
    } catch {
    }
  };
  sock?.ev?.on("messages.upsert", async ({ messages }) => {
    for (const m of messages ?? []) await handler(m);
  });
  return () => {
    try {
      sock?.ev?.off("messages.upsert", handler);
    } catch {
    }
  };
}
function inspectViewOnce(msg) {
  const m = msg?.message ?? {};
  const inner = m.viewOnceMessage?.message ?? m.viewOnceMessageV2?.message ?? m.viewOnceMessageV2Extension?.message ?? null;
  if (!inner) return { isViewOnce: false, hasMedia: false };
  const type = Object.keys(inner)[0];
  return { isViewOnce: true, type, hasMedia: type !== "conversation" && type !== "extendedTextMessage" };
}
function viewOnceNotice(sender) {
  return `\u{1F441}\uFE0F @${String(sender).replace(/@.*$/, "")} sent a view-once message (saved from auto-expire by policy).`;
}
var URL_RE = /(https?:\/\/[^\s]+|(?:www\.)[^\s]+\.[a-z]{2,}[^\s]*|chat\.whatsapp\.com\/[A-Za-z0-9]+)/gi;
function extractSuspiciousLinks(text) {
  if (!text) return [];
  return Array.from(new Set(text.match(URL_RE) ?? []));
}
function isForbiddenLink(text, opts = {}) {
  const links = extractSuspiciousLinks(text);
  if (!links.length) return false;
  const allow = opts.allowlist ?? [];
  const allowed = (link) => allow.some((a) => typeof a === "string" ? link.includes(a) : a.test(link));
  return links.some((l) => !allowed(l));
}
function antiLinkWarning(sender, link, opts = {}) {
  return (opts.warnText ?? "\u26A0\uFE0F @\u200B{sender} links are not allowed here: {link}").replaceAll("{sender}", sender.replace(/@.*$/, "")).replaceAll("{link}", link);
}
function renderGreeting(template, vars) {
  return template.replaceAll("{user}", vars.user ?? "").replaceAll("{group}", vars.group ?? "").replaceAll("{count}", String(vars.count ?? "")).replaceAll("{desc}", vars.desc ?? "");
}
var DEFAULT_WELCOME = "\u{1F44B} Welcome @{user} to *{group}* \u2014 you are member #{count}! \u{1F389}";
var DEFAULT_GOODBYE = "\u{1F44B} @{user} left *{group}*. We will miss you!";
function watchGroupGreetings(sock, opts = {}) {
  const handler = async (update) => {
    try {
      const { id, participants, action } = update ?? {};
      if (!id || !Array.isArray(participants) || !participants.length) return;
      if (action !== "add" && action !== "remove") return;
      const template = action === "add" ? opts.welcome ?? DEFAULT_WELCOME : opts.goodbye ?? DEFAULT_GOODBYE;
      const meta2 = opts.fetchGroupMeta ? await opts.fetchGroupMeta(id).catch(() => void 0) : void 0;
      for (const p of participants) {
        const text = renderGreeting(template, {
          user: String(p).replace(/@.*$/, ""),
          group: meta2?.subject ?? id,
          count: meta2?.size,
          desc: meta2?.desc ?? ""
        });
        await sock.sendMessage(id, { text, mentions: [p, ...opts.mentions ?? []] });
      }
    } catch {
    }
  };
  sock?.ev?.on("group-participants.update", handler);
  return () => {
    try {
      sock?.ev?.off("group-participants.update", handler);
    } catch {
    }
  };
}
function watchAutoRead(sock, opts = {}) {
  const handler = async ({ messages }) => {
    for (const m of messages ?? []) {
      try {
        const jid = m?.key?.remoteJid;
        if (!jid) continue;
        if ((opts.skipStatus ?? true) && jid === "status@broadcast") continue;
        if (opts.allowChats && !opts.allowChats.includes(jid)) continue;
        await sock.readMessages?.([m.key]).catch(() => void 0);
      } catch {
      }
    }
  };
  sock?.ev?.on("messages.upsert", handler);
  return () => {
    try {
      sock?.ev?.off("messages.upsert", handler);
    } catch {
    }
  };
}
function watchAutoReact(sock, emoji = "\u{1F525}", filter) {
  const handler = async ({ messages }) => {
    for (const m of messages ?? []) {
      try {
        if (m?.key?.fromMe) continue;
        if (filter && !filter(m)) continue;
        await sock.sendMessage(m.key.remoteJid, { react: { text: emoji, key: m.key } });
      } catch {
      }
    }
  };
  sock?.ev?.on("messages.upsert", handler);
  return () => {
    try {
      sock?.ev?.off("messages.upsert", handler);
    } catch {
    }
  };
}
var EPHEMERAL_SECONDS = {
  "24h": 86400,
  "7d": 604800,
  "90d": 7776e3,
  off: 0
};
async function setDisappearingMessages(sock, chatJid, duration) {
  const seconds = EPHEMERAL_SECONDS[duration];
  if (typeof sock?.sendMessage !== "function") throw new TypeError("[waplus] socket cannot send messages");
  await sock.sendMessage(chatJid, { disappearingMessagesInChat: seconds });
}
function asEphemeral(content, seconds = 86400) {
  return { ephemeralMessage: { message: content, ephemeralExpiration: seconds } };
}
function createScheduler(sock) {
  const jobs = /* @__PURE__ */ new Map();
  let seq = 0;
  return {
    jobs,
    /** Send `text` to `chatJid` after `delayMs`. Returns job id. */
    schedule(chatJid, text, delayMs, extra) {
      const id = `job-${Date.now().toString(36)}-${seq++}`;
      const run = async () => {
        try {
          await sock.sendMessage(chatJid, { text, mentions: extra?.mentions });
        } finally {
          jobs.delete(id);
        }
      };
      const timer = setTimeout(() => void run(), Math.max(0, delayMs));
      const job = {
        id,
        at: Date.now() + delayMs,
        chatJid,
        text,
        mentions: extra?.mentions,
        timer,
        run,
        cancel: () => {
          clearTimeout(timer);
          jobs.delete(id);
        }
      };
      jobs.set(id, job);
      return id;
    },
    /** Schedule a daily reminder at a given hour/minute (local time). */
    scheduleDaily(chatJid, text, hour, minute = 0, extra) {
      const now = /* @__PURE__ */ new Date();
      const next = new Date(now);
      next.setHours(hour, minute, 0, 0);
      if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1);
      return this.schedule(chatJid, text, next.getTime() - Date.now(), extra);
    },
    cancel(id) {
      const job = jobs.get(id);
      if (!job) return false;
      job.cancel();
      return true;
    },
    cancelAll() {
      const n = jobs.size;
      for (const job of jobs.values()) clearTimeout(job.timer);
      jobs.clear();
      return n;
    },
    pending() {
      return [...jobs.values()].map((j) => ({ id: j.id, at: j.at, chatJid: j.chatJid, text: j.text }));
    }
  };
}
async function bulkSend(sock, jids, text, opts = {}) {
  const delayMs = opts.delayMs ?? 1200;
  const jitterMs = opts.jitterMs ?? 400;
  const result = { total: jids.length, sent: 0, failed: 0, failures: [] };
  for (let i = 0; i < jids.length; i++) {
    if (opts.signal?.aborted) break;
    const jid = jids[i];
    const body = opts.buildText ? opts.buildText(jid, i) : text;
    try {
      await sock.sendMessage(jid, { text: body });
      result.sent++;
      opts.onProgress?.({ index: i, total: jids.length, jid, ok: true });
    } catch (error) {
      result.failed++;
      result.failures.push({ jid, error });
      opts.onProgress?.({ index: i, total: jids.length, jid, ok: false, error });
    }
    if (i < jids.length - 1) {
      const wait2 = delayMs + Math.floor(Math.random() * Math.max(0, jitterMs));
      await new Promise((resolve, reject) => {
        const t = setTimeout(resolve, wait2);
        opts.signal?.addEventListener("abort", () => {
          clearTimeout(t);
          reject(new Error("aborted"));
        }, { once: true });
      }).catch(() => void 0);
      if (opts.signal?.aborted) break;
    }
  }
  return result;
}
function createChatBot(sock, rules = []) {
  const list = [...rules];
  const handler = async ({ messages }) => {
    for (const m of messages ?? []) {
      try {
        if (!m?.message || m.key?.fromMe) continue;
        const text = getText(m);
        const chatJid = m.key?.remoteJid;
        for (const rule of list) {
          if (rule.onlyChats && !rule.onlyChats.includes(chatJid)) continue;
          if (rule.skipGroups && String(chatJid).endsWith("@g.us")) continue;
          const hit = rule.match === "any" ? true : typeof rule.match === "string" ? text.toLowerCase().includes(rule.match.toLowerCase()) : rule.match.test(text);
          if (!hit) continue;
          if (rule.chance !== void 0 && Math.random() > rule.chance) continue;
          const out = typeof rule.reply === "function" ? await rule.reply(m, text) : rule.reply;
          if (out) await sock.sendMessage(chatJid, { text: out }, { quoted: m });
          break;
        }
      } catch {
      }
    }
  };
  sock?.ev?.on("messages.upsert", handler);
  return {
    add(rule) {
      list.push(rule);
    },
    remove(index) {
      list.splice(index, 1);
    },
    rules() {
      return [...list];
    },
    stop() {
      try {
        sock?.ev?.off("messages.upsert", handler);
      } catch {
      }
    }
  };
}
function tallyPollUpdates(pollCreation, updates) {
  const question = pollCreation?.pollCreationMessageV3?.name ?? pollCreation?.pollCreationMessage?.name ?? "Poll";
  const names = pollCreation?.pollCreationMessageV3?.options?.map((o) => o.optionName) ?? pollCreation?.pollCreationMessage?.options?.map((o) => o.optionName) ?? [];
  const votes = /* @__PURE__ */ new Map();
  for (const name of names) votes.set(name, /* @__PURE__ */ new Set());
  for (const u of updates) {
    const voter = u?.key?.participant || u?.key?.remoteJid || "unknown";
    const selected = u?.message?.pollUpdateMessage?.vote?.selectedOptions ?? [];
    for (const s of selected) {
      if (!votes.has(s)) votes.set(s, /* @__PURE__ */ new Set());
      votes.get(s).add(voter);
    }
  }
  const options = [...votes.entries()].map(([name, set]) => ({ name, votes: set.size, voters: [...set] }));
  options.sort((a, b) => b.votes - a.votes);
  return { pollId: pollCreation?.key?.id ?? "poll", question, options, totalVotes: options.reduce((n, o) => n + o.votes, 0) };
}
function formatPollTally(tally) {
  const lines = tally.options.map((o, i) => `${i + 1}. ${o.name} \u2014 *${o.votes}* vote${o.votes === 1 ? "" : "s"}`);
  return `\u{1F4CA} *${tally.question}*
${lines.join("\n")}

Total: ${tally.totalVotes}`;
}

// src/extra/index.ts
var import_node_crypto3 = require("crypto");
var import_promises6 = require("fs/promises");
var import_node_path4 = require("path");
function parseCallEvent(node) {
  if (!node) return null;
  const call2 = node?.call ?? node;
  if (!call2?.from || !call2?.id) return null;
  return {
    id: String(call2.id),
    from: String(call2.from),
    isVideo: Boolean(call2.isVideo),
    isGroup: String(call2.from).endsWith("@g.us"),
    timestamp: Number(call2?.t ?? Date.now() / 1e3),
    raw: node
  };
}
function watchCalls(sock, opts = {}) {
  const handler = async (events) => {
    for (const node of events ?? []) {
      try {
        const call2 = parseCallEvent(node?.call ?? node);
        if (!call2) continue;
        const event = node?.status ?? node?.call?.status ?? "offer";
        opts.onCall?.(call2, event);
        if ((opts.autoReject ?? true) && (event === "offer" || node?.call)) {
          try {
            await sock.rejectCall?.(call2.id, call2.from).catch(() => void 0);
            if (typeof sock.rejectCall !== "function") {
              await sock.sendMessage?.(call2.from, { text: "\u274C Call rejected by bot policy." }).catch(() => void 0);
            }
          } catch {
          }
          if (opts.rejectText) {
            await sock.sendMessage?.(call2.from, { text: opts.rejectText }).catch(() => void 0);
          }
        }
      } catch {
      }
    }
  };
  sock?.ev?.on("call", handler);
  return () => {
    try {
      sock?.ev?.off("call", handler);
    } catch {
    }
  };
}
async function fetchProfile(sock, jid) {
  const info = { jid };
  try {
    info.name = await sock.getContactById?.(jid)?.then?.((c) => c?.name ?? c?.notify).catch(() => void 0);
  } catch {
  }
  try {
    const statuses = await sock.fetchStatus?.(jid).catch(() => void 0);
    const first = Array.isArray(statuses) ? statuses[0] : statuses;
    info.status = first?.status ?? (typeof first === "string" ? first : void 0);
  } catch {
  }
  try {
    info.pictureUrl = await sock.profilePictureUrl?.(jid, "image").catch(() => null);
  } catch {
    info.pictureUrl = null;
  }
  return info;
}
async function setProfileName(sock, name) {
  if (!name?.trim()) throw new TypeError("[waplus] name is required");
  if (typeof sock.updateProfileName === "function") return sock.updateProfileName(name.trim());
  if (typeof sock.setDisplayName === "function") return sock.setDisplayName(name.trim());
  throw new Error("[waplus] This socket fork has no profile-name API");
}
async function setBio(sock, status) {
  if (typeof sock.updateProfileStatus === "function") return sock.updateProfileStatus(status);
  throw new Error("[waplus] This socket fork has no profile-status API");
}
async function archiveChat(sock, jid, archive = true) {
  if (typeof sock.chatModify !== "function") throw new Error("[waplus] chatModify not supported by this fork");
  await sock.chatModify({ archive }, jid);
}
async function muteChat(sock, jid, muteMs = 7 * 24 * 3600 * 1e3) {
  if (typeof sock.chatModify !== "function") throw new Error("[waplus] chatModify not supported by this fork");
  await sock.chatModify({ mute: muteMs }, jid);
}
async function unmuteChat(sock, jid) {
  if (typeof sock.chatModify !== "function") throw new Error("[waplus] chatModify not supported by this fork");
  await sock.chatModify({ mute: null }, jid);
}
async function pinChat(sock, jid, pin = true) {
  if (typeof sock.chatModify !== "function") throw new Error("[waplus] chatModify not supported by this fork");
  await sock.chatModify({ pin }, jid);
}
async function markChatUnread(sock, jid) {
  try {
    await sock.chatModify({ markRead: false, lastMessages: [] }, jid);
    return true;
  } catch {
    return false;
  }
}
async function getAvatarUrl(sock, jid) {
  try {
    return await sock.profilePictureUrl(jid, "image") ?? null;
  } catch {
    return null;
  }
}
async function setPresence(sock, jid, presence = "composing") {
  if (typeof sock.sendPresenceUpdate !== "function") return;
  await sock.sendPresenceUpdate(presence, jid).catch(() => void 0);
}
function vaultKey(password, salt) {
  return (0, import_node_crypto3.createHash)("sha256").update(salt).update(password).digest();
}
async function backupAuthEncrypted(authDir, outFile, password) {
  if (!password || password.length < 8) throw new TypeError("[waplus] vault password must be \u2265 8 chars");
  const names = await (0, import_promises6.readdir)(authDir).catch(() => []);
  const entries = [];
  for (const name of names) {
    try {
      const buf = await (0, import_promises6.readFile)((0, import_node_path4.join)(authDir, name));
      entries.push({ name, data: buf.toString("base64") });
    } catch {
    }
  }
  const plain = JSON.stringify({ v: 1, at: (/* @__PURE__ */ new Date()).toISOString(), entries });
  const salt = (0, import_node_crypto3.randomBytes)(16);
  const iv = (0, import_node_crypto3.randomBytes)(12);
  const cipher = (0, import_node_crypto3.createCipheriv)("aes-256-gcm", vaultKey(password, salt), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  const bundle = JSON.stringify({
    v: 1,
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    data: enc.toString("base64")
  });
  await (0, import_promises6.writeFile)(outFile, bundle, "utf8");
  return { file: outFile, files: entries.length, bytes: Buffer.byteLength(bundle) };
}
async function restoreAuthEncrypted(vaultFile, authDir, password) {
  const { mkdir: mkdir4 } = await import("fs/promises");
  const raw = await (0, import_promises6.readFile)(vaultFile, "utf8");
  const bundle = JSON.parse(raw);
  const salt = Buffer.from(bundle.salt, "base64");
  const iv = Buffer.from(bundle.iv, "base64");
  const tag = Buffer.from(bundle.tag, "base64");
  const data = Buffer.from(bundle.data, "base64");
  const decipher = (0, import_node_crypto3.createDecipheriv)("aes-256-gcm", vaultKey(password, salt), iv);
  decipher.setAuthTag(tag);
  const plain = Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  const parsed = JSON.parse(plain);
  await mkdir4(authDir, { recursive: true });
  let n = 0;
  for (const e of parsed.entries ?? []) {
    await (0, import_promises6.writeFile)((0, import_node_path4.join)(authDir, e.name), Buffer.from(e.data, "base64"));
    n++;
  }
  return n;
}
async function postJson(url, payload, opts) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 8e3);
  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...opts.secret ? { authorization: `Bearer ${opts.secret}` } : {},
        ...opts.headers ?? {}
      },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    }).catch(() => void 0);
  } finally {
    clearTimeout(t);
  }
}
function attachWebhook(sock, opts) {
  const cleanups = [];
  const on = (event, handler) => {
    sock?.ev?.on(event, handler);
    cleanups.push(() => {
      try {
        sock?.ev?.off(event, handler);
      } catch {
      }
    });
  };
  const wants = (e) => !opts.events || opts.events.includes(e);
  if (wants("messages")) {
    on(
      "messages.upsert",
      (update) => void postJson(opts.url, {
        type: "messages",
        at: (/* @__PURE__ */ new Date()).toISOString(),
        count: update?.messages?.length ?? 0,
        messages: (update?.messages ?? []).map((m) => ({
          chat: m?.key?.remoteJid,
          fromMe: !!m?.key?.fromMe,
          id: m?.key?.id,
          text: opts.redactText ? "[redacted]" : void 0
        }))
      }, opts)
    );
  }
  if (wants("connection")) {
    on(
      "connection.update",
      (update) => void postJson(opts.url, { type: "connection", at: (/* @__PURE__ */ new Date()).toISOString(), connection: update?.connection }, opts)
    );
  }
  if (wants("calls")) {
    on(
      "call",
      (events) => void postJson(opts.url, { type: "calls", at: (/* @__PURE__ */ new Date()).toISOString(), count: events?.length ?? 0 }, opts)
    );
  }
  if (wants("groups")) {
    on(
      "group-participants.update",
      (update) => void postJson(opts.url, { type: "groups", at: (/* @__PURE__ */ new Date()).toISOString(), update }, opts)
    );
  }
  return () => {
    for (const fn of cleanups) fn();
  };
}
function createHealthMonitor(sock, opts = {}) {
  const startedAt = Date.now();
  let attempt = 0;
  const handler = (update) => {
    if (update?.connection === "close") attempt++;
    if (update?.connection === "open") attempt = 0;
    opts.onState?.({ connection: update?.connection, attempt, uptimeMs: Date.now() - startedAt });
  };
  sock?.ev?.on("connection.update", handler);
  return {
    get attempts() {
      return attempt;
    },
    startedAt,
    uptimeMs: () => Date.now() - startedAt,
    shouldReconnectAfter: (_code) => {
      const max = opts.maxAttempts ?? Number.POSITIVE_INFINITY;
      return attempt < max;
    },
    nextDelayMs: () => {
      const base = opts.baseDelayMs ?? 2e3;
      const cap = opts.maxDelayMs ?? 6e4;
      return Math.min(cap, base * 2 ** Math.min(attempt, 8));
    },
    stop: () => {
      try {
        sock?.ev?.off("connection.update", handler);
      } catch {
      }
    }
  };
}
function attachAIBridge(sock, opts) {
  const handler = async ({ messages }) => {
    for (const m of messages ?? []) {
      try {
        if (!m?.message || m.key?.fromMe) continue;
        const chatJid = m.key?.remoteJid ?? "";
        const isGroup = chatJid.endsWith("@g.us");
        if (isGroup && !opts.allowGroups) continue;
        const raw = m.message?.conversation ?? m.message?.extendedTextMessage?.text ?? m.message?.imageMessage?.caption ?? "";
        const text = raw.trim();
        if (!text) continue;
        let prompt = null;
        if (opts.prefix) {
          if (!text.toLowerCase().startsWith(opts.prefix.toLowerCase())) continue;
          prompt = text.slice(opts.prefix.length).trim();
        } else if (!isGroup) {
          prompt = text;
        } else {
          continue;
        }
        if (!prompt) continue;
        prompt = prompt.slice(0, opts.maxPromptChars ?? 2e3);
        try {
          await sock.sendPresenceUpdate?.("composing", chatJid).catch(() => void 0);
          const sender = m.key?.participant || chatJid;
          const out = await opts.generate(prompt, { chatJid, sender });
          if (out?.trim()) await sock.sendMessage(chatJid, { text: out.trim() }, { quoted: m });
        } catch {
          if (opts.fallback) await sock.sendMessage(chatJid, { text: opts.fallback }, { quoted: m }).catch(() => void 0);
        }
      } catch {
      }
    }
  };
  sock?.ev?.on("messages.upsert", handler);
  return () => {
    try {
      sock?.ev?.off("messages.upsert", handler);
    } catch {
    }
  };
}
function attachTranslator(sock, opts) {
  const prefix = (opts.prefix ?? "!tr").toLowerCase();
  const handler = async ({ messages }) => {
    for (const m of messages ?? []) {
      try {
        const raw = m?.message?.conversation ?? m?.message?.extendedTextMessage?.text ?? "";
        if (!raw?.toLowerCase().startsWith(prefix)) continue;
        const rest = raw.slice(prefix.length).trim().split(/\s+/);
        const lang = rest.shift();
        const text = rest.join(" ");
        if (!lang || !text) {
          await sock.sendMessage(m.key.remoteJid, { text: `Usage: ${prefix} <lang> <text>` }, { quoted: m });
          continue;
        }
        const out = await opts.translate(text, lang).catch(() => null);
        await sock.sendMessage(m.key.remoteJid, { text: out ?? "\u26A0\uFE0F Translation failed." }, { quoted: m });
      } catch {
      }
    }
  };
  sock?.ev?.on("messages.upsert", handler);
  return () => {
    try {
      sock?.ev?.off("messages.upsert", handler);
    } catch {
    }
  };
}
function prettyPairingCode(code) {
  const clean = String(code ?? "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;
}
function loginHint(mode, extra) {
  return mode === "qr" ? `\u{1F4F1} WhatsApp \u2192 Linked devices \u2192 Link a device \u2192 scan QR.${extra ? ` ${extra}` : ""}` : `\u{1F4F1} WhatsApp \u2192 Linked devices \u2192 Link with phone number \u2192 enter code.${extra ? ` ${extra}` : ""}`;
}

// src/anim/index.ts
function buildFrames(list) {
  return [...list];
}
function loadingBarFrames(width = 12) {
  const out = [];
  for (let i = 0; i <= width; i++) {
    out.push(`\u23F3 Loading...
[${"\u2588".repeat(i)}${"\u2591".repeat(width - i)}] ${Math.round(i / width * 100)}%`);
  }
  out.push("\u2705 Done!");
  return buildFrames(out);
}
function typingDotsFrames(text = "Thinking", cycles = 3) {
  const dots = [".", "..", "...", "...."];
  const out = [];
  for (let c = 0; c < cycles; c++) for (const d of dots) out.push(`${text}${d}`);
  out.push(`${text} \u2705`);
  return buildFrames(out);
}
function rocketFrames() {
  return buildFrames([
    "\u{1F680} Preparing...\n\u{1F30D}\n|\n|\n\u{1F680}",
    "\u{1F680} Liftoff!\n\u{1F30D}\n|\n\u{1F680}\n",
    "\u{1F680} Climbing...\n\u{1F680}\n\u2601\uFE0F\n\n\u{1F30D}",
    "\u{1F680} Stage 2...\n\u2601\uFE0F\n\u{1F680}\n\u2728\n",
    "\u{1F6F0}\uFE0F Orbit achieved! \u{1F680}\u2728\u{1F30D}"
  ]);
}
function diceFrames(final = "\u{1F3B2} 6") {
  const faces = ["\u{1F3B2} 1", "\u{1F3B2} 2", "\u{1F3B2} 3", "\u{1F3B2} 4", "\u{1F3B2} 5", "\u{1F3B2} 6"];
  const out = [...faces, ...faces.slice(0, 3), `\u{1F3AF} Result: ${final}`];
  return buildFrames(out);
}
function spinnerFrames(label = "Processing", cycles = 2) {
  const spin = ["\u280B", "\u2819", "\u2839", "\u2838", "\u283C", "\u2834", "\u2826", "\u2827", "\u2807", "\u280F"];
  const out = [];
  for (let c = 0; c < cycles; c++) for (const s of spin) out.push(`${s} ${label}...`);
  out.push(`\u2705 ${label} complete!`);
  return buildFrames(out);
}
function waveFrames(width = 10, steps = 12) {
  const out = [];
  for (let s = 0; s < steps; s++) {
    const pos = Math.round((Math.sin(s / steps * Math.PI * 2) + 1) / 2 * (width - 1));
    out.push("\u{1F30A}" + "\u2500".repeat(pos) + "\u{1F3C4}" + "\u2500".repeat(width - 1 - pos) + "\u{1F30A}");
  }
  return buildFrames(out);
}
function matrixFrames(rows = 5) {
  const glyphs = ["\uFF8A", "\uFF90", "\uFF8B", "\uFF70", "\uFF73", "\uFF7C", "\uFF85", "\uFF93", "\uFF86", "\uFF7B", "01", "10"];
  const out = [];
  let pick2 = 0;
  for (let r = 0; r < rows; r++) {
    const line = Array.from({ length: 8 }, () => glyphs[pick2++ % glyphs.length]).join(" ");
    out.push(`\`\`\`
${line}
${out.length ? out[out.length - 1].replace(/```/g, "") : ""}\`\`\``.slice(0, 400));
  }
  out.push("\u{1F48A} Wake up... waplus has you. \u{1F407}");
  return buildFrames(out);
}
function countdownFrames(from = 5) {
  const out = [];
  for (let i = from; i >= 1; i--) out.push(`${i}... ${"\u{1F522}".repeat(1)}`);
  out.push("\u{1F389} GO! \u{1F389}");
  return buildFrames(out);
}
function heartFrames(beats = 4) {
  const out = [];
  for (let b = 0; b < beats; b++) {
    out.push("\u{1F90D} Sending love...");
    out.push("\u2764\uFE0F Sending love... \u2764\uFE0F");
    out.push("\u{1F496}\u{1F496}\u{1F496}");
  }
  out.push("\u{1F49D} Delivered with waplus!");
  return buildFrames(out);
}
function fireworksFrames() {
  return buildFrames([
    "\u{1F387} Lighting the fuse...",
    "\u{1F387} *fizz* . . .",
    "\u{1F4A5} *BOOM*",
    "\u{1F386}\u{1F387}\u{1F386}\n\u2728\u2728\u2728\n\u{1F387}\u{1F386}\u{1F387}",
    "\u{1F31F}\u{1F31F}\u{1F31F} Celebration! \u{1F31F}\u{1F31F}\u{1F31F}"
  ]);
}
function coinFlipFrames() {
  return buildFrames(["\u{1FA99} Flipping...", "\u{1FA99} . . .", "\u{1F451} Heads!", "\u2696\uFE0F Final: \u{1F451} Heads"]);
}
function slotsFrames() {
  const reels = ["\u{1F352}", "\u{1F34B}", "\u2B50", "\u{1F48E}", "7\uFE0F\u20E3"];
  let n = 0;
  const spin = () => [reels[n++ % reels.length], reels[n++ % reels.length], reels[n++ % reels.length]].join(" | ");
  return buildFrames([`\u{1F3B0} ${spin()}`, `\u{1F3B0} ${spin()}`, `\u{1F3B0} ${spin()}`, "\u{1F3B0} \u2B50 | \u2B50 | \u2B50\n\u{1F389} JACKPOT!"]);
}
var ANIMATIONS = {
  loading: loadingBarFrames,
  typing: typingDotsFrames,
  rocket: rocketFrames,
  dice: diceFrames,
  spinner: spinnerFrames,
  wave: waveFrames,
  matrix: matrixFrames,
  countdown: countdownFrames,
  heart: heartFrames,
  fireworks: fireworksFrames,
  coin: coinFlipFrames,
  slots: slotsFrames
};
async function playAnimation(sock, chatJid, frames, opts = {}) {
  if (!frames.length) return { framesPlayed: 0, stopped: false };
  const intervalMs = Math.max(120, opts.intervalMs ?? 450);
  const loops = Math.max(1, opts.loops ?? 1);
  const sent = await sock.sendMessage(
    chatJid,
    { text: frames[0] },
    { ...opts.quoted ? { quoted: opts.quoted } : {}, ...opts.mentions ? { mentions: opts.mentions } : {} }
  );
  const key = sent?.key;
  let played = 1;
  let stopped = false;
  const sleep2 = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let l = 0; l < loops; l++) {
    for (let i = l === 0 ? 1 : 0; i < frames.length; i++) {
      if (opts.signal?.aborted) {
        stopped = true;
        return { messageId: key?.id, framesPlayed: played, stopped };
      }
      await sleep2(intervalMs);
      try {
        await sock.sendMessage(chatJid, { text: frames[i], edit: key });
      } catch {
        await sock.sendMessage(chatJid, { text: frames[i] }).catch(() => void 0);
      }
      played++;
    }
  }
  return { messageId: key?.id, framesPlayed: played, stopped };
}
async function playNamed(sock, chatJid, name, opts = {}) {
  const frames = ANIMATIONS[name]();
  return playAnimation(sock, chatJid, frames, opts);
}
var animLoading = (s, j, o) => playAnimation(s, j, loadingBarFrames(), o);
var animTyping = (s, j, o) => playAnimation(s, j, typingDotsFrames(), o);
var animRocket = (s, j, o) => playAnimation(s, j, rocketFrames(), o);
var animDice = (s, j, o) => playAnimation(s, j, diceFrames(), o);
var animSpinner = (s, j, o) => playAnimation(s, j, spinnerFrames(), o);
var animWave = (s, j, o) => playAnimation(s, j, waveFrames(), o);
var animMatrix = (s, j, o) => playAnimation(s, j, matrixFrames(), o);
var animCountdown = (s, j, o) => playAnimation(s, j, countdownFrames(), o);
var animHeart = (s, j, o) => playAnimation(s, j, heartFrames(), o);
var animFireworks = (s, j, o) => playAnimation(s, j, fireworksFrames(), o);

// src/games/index.ts
function rollDice(sides = 6) {
  const s = Math.max(2, Math.min(100, Math.floor(sides) || 6));
  return 1 + Math.floor(Math.random() * s);
}
function flipCoin() {
  return Math.random() < 0.5 ? "Heads" : "Tails";
}
function playRps(player) {
  const choices = ["rock", "paper", "scissors"];
  const bot = choices[Math.floor(Math.random() * 3)];
  if (bot === player) return { bot, result: "draw" };
  const win = player === "rock" && bot === "scissors" || player === "paper" && bot === "rock" || player === "scissors" && bot === "paper";
  return { bot, result: win ? "win" : "lose" };
}
function rpsMessage(player) {
  const { bot, result } = playRps(player);
  const emoji = { rock: "\u{1FAA8}", paper: "\u{1F4C4}", scissors: "\u2702\uFE0F" };
  const verdict = result === "win" ? "\u{1F389} You win!" : result === "lose" ? "\u{1F916} Bot wins!" : "\u{1F91D} It's a draw!";
  return `${emoji[player]} You vs ${emoji[bot]} Bot
${verdict}`;
}
var TRIVIA = [
  { q: "What is the capital of Nigeria?", options: ["Lagos", "Abuja", "Kano", "Ibadan"], answer: 1 },
  { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
  { q: 'What does "HTTP" stand for?', options: ["HyperText Transfer Protocol", "HighText Transfer Program", "Hyperlink Text Transmission Process", "Host Transfer Text Protocol"], answer: 0 },
  { q: "Which year did Nigeria gain independence?", options: ["1957", "1960", "1963", "1970"], answer: 1 },
  { q: "What is 12 \xD7 12?", options: ["124", "132", "144", "156"], answer: 2 }
];
function randomTrivia() {
  return TRIVIA[Math.floor(Math.random() * TRIVIA.length)];
}
function formatTrivia(t) {
  const letters = ["A", "B", "C", "D"];
  const lines = t.options.map((o, i) => `${letters[i]}. ${o}`);
  return `\u{1F9E0} *Trivia*
${t.q}

${lines.join("\n")}

Reply with A/B/C/D!`;
}
function checkTriviaAnswer(t, reply2) {
  const letters = ["A", "B", "C", "D"];
  const norm = reply2.trim().toUpperCase();
  const idx = letters.indexOf(norm) !== -1 ? letters.indexOf(norm) : t.options.findIndex((o) => o.toLowerCase() === norm.toLowerCase());
  return idx === t.answer;
}
function startGuessGame(min = 1, max = 100) {
  return { target: min + Math.floor(Math.random() * (max - min + 1)), attempts: 0, min, max };
}
function guessNumber(game, n) {
  game.attempts++;
  if (n === game.target) return { hint: "correct", attempts: game.attempts };
  return { hint: n < game.target ? "higher" : "lower", attempts: game.attempts };
}
function createLeaderboard() {
  const scores = /* @__PURE__ */ new Map();
  return {
    add(userJid, points = 1) {
      const v = (scores.get(userJid) ?? 0) + points;
      scores.set(userJid, v);
      return v;
    },
    top(limit = 10) {
      return [...scores.entries()].map(([jid, points]) => ({ jid, points })).sort((a, b) => b.points - a.points).slice(0, limit);
    },
    formatTop(limit = 10) {
      const rows = this.top(limit);
      if (!rows.length) return "\u{1F3C6} No scores yet. Play a game!";
      const medals = ["\u{1F947}", "\u{1F948}", "\u{1F949}"];
      return "\u{1F3C6} *Leaderboard*\n" + rows.map((r, i) => `${medals[i] ?? `${i + 1}.`} @${r.jid.replace(/@.*$/, "")} \u2014 ${r.points} pts`).join("\n");
    },
    reset() {
      scores.clear();
    }
  };
}
var QUOTES = [
  "\u201CThe best way out is always through.\u201D \u2014 Robert Frost",
  "\u201CSmall steps every day.\u201D \u2014 waplus philosophy",
  "\u201CDone is better than perfect.\u201D \u2014 Sheryl Sandberg",
  "\u201CYou miss 100% of the shots you don\u2019t take.\u201D \u2014 Wayne Gretzky",
  "\u201CNo pressure, no diamonds.\u201D \u2014 Thomas Carlyle"
];
var JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs! \u{1F41B}",
  "I told my WiFi a joke... it didn\u2019t respond. Bad connection. \u{1F4F6}",
  "Why did the bot go to therapy? Too many unresolved promises. \u{1F605}",
  "Debugging: being the detective in a crime movie where you are also the murderer. \u{1F50D}"
];
var FACTS = [
  "\u{1F36F} Honey never spoils. Archaeologists found edible honey in ancient tombs.",
  "\u{1F419} Octopuses have three hearts.",
  "\u{1F30D} Nigeria is Africa\u2019s most populous country.",
  "\u26A1 A single WhatsApp message travels through more infra than Apollo 11 had onboard."
];
function randomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}
function randomJoke() {
  return JOKES[Math.floor(Math.random() * JOKES.length)];
}
function randomFact() {
  return FACTS[Math.floor(Math.random() * FACTS.length)];
}
function eightBall(question) {
  const answers = ["Yes \u2705", "No \u274C", "Maybe \u{1F914}", "Ask again later \u{1F52E}", "Definitely! \u{1F389}", "Don\u2019t count on it \u{1F648}"];
  let h = 0;
  for (const c of question) h = h * 31 + c.charCodeAt(0) >>> 0;
  return `\u{1F3B1} ${question.trim() || "..."}
Answer: ${answers[h % answers.length]}`;
}
var hitsByUser = /* @__PURE__ */ new Map();
var warnsByUser = /* @__PURE__ */ new Map();
function checkMessage(text, sender, opts = {}) {
  const reasons = [];
  let matched;
  const lower = text.toLowerCase();
  for (const w of opts.bannedWords ?? []) {
    if (w && lower.includes(w.toLowerCase())) {
      reasons.push("banned-word");
      matched = w;
      break;
    }
  }
  const minLen = opts.minLengthForCaps ?? 12;
  if (text.length >= minLen) {
    const letters = text.replace(/[^A-Za-z]/g, "");
    if (letters.length >= 6) {
      const caps = text.replace(/[^A-Z]/g, "").length / letters.length;
      if (caps >= (opts.maxCapsRatio ?? 0.7)) reasons.push("caps");
    }
  }
  const now = Date.now();
  const windowMs = opts.floodWindowMs ?? 8e3;
  const arr = (hitsByUser.get(sender) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hitsByUser.set(sender, arr);
  if (arr.length > (opts.floodMax ?? 5)) reasons.push("flood");
  return { hit: reasons.length > 0, reasons, matched };
}
function addWarning(sender, limit = 3) {
  const warnings = (warnsByUser.get(sender) ?? 0) + 1;
  warnsByUser.set(sender, warnings);
  return { warnings, exceeded: warnings >= limit };
}
function resetWarnings(sender) {
  if (sender) warnsByUser.delete(sender);
  else warnsByUser.clear();
}
function automodNotice(sender, verdict) {
  const short = sender.replace(/@.*$/, "");
  if (verdict.reasons.includes("banned-word")) return `\u26A0\uFE0F @${short}, that word is not allowed here (${verdict.matched}).`;
  if (verdict.reasons.includes("flood")) return `\u26A0\uFE0F @${short}, slow down \u2014 you are sending too fast.`;
  if (verdict.reasons.includes("caps")) return `\u26A0\uFE0F @${short}, please turn off caps lock.`;
  return `\u26A0\uFE0F @${short}, please follow the group rules.`;
}

// src/server/index.ts
var import_node_http = require("http");
function ok(data, status = 200) {
  return { status, data };
}
function botJid(sock) {
  const id = sock?.user?.id;
  if (!id) return null;
  return id.includes("@") ? id : `${id}@s.whatsapp.net`;
}
function buildRouteTable(sock) {
  const startedAt = Date.now();
  return {
    "GET /health": async () => ok({ ok: true, uptimeMs: Date.now() - startedAt, bot: botJid(sock) }),
    "POST /send": async ({ body }) => {
      if (!body?.to || !body?.text) return { status: 400, data: { ok: false, error: "Need { to, text }" } };
      const res = await sock.sendMessage(body.to, { text: body.text, mentions: body.mentions });
      return ok({ ok: true, id: res?.key?.id });
    },
    "POST /image": async ({ body }) => {
      if (!body?.to || !body?.url) return { status: 400, data: { ok: false, error: "Need { to, url, caption? }" } };
      const res = await sock.sendMessage(body.to, { image: { url: body.url }, caption: body.caption });
      return ok({ ok: true, id: res?.key?.id });
    },
    "POST /react": async ({ body }) => {
      if (!body?.chat || !body?.messageId) return { status: 400, data: { ok: false, error: "Need { chat, messageId, emoji }" } };
      await sock.sendMessage(body.chat, { react: { text: body.emoji ?? "\u2764\uFE0F", key: { remoteJid: body.chat, id: body.messageId } } });
      return ok({ ok: true });
    },
    "POST /group/kick": async ({ body }) => {
      if (!body?.group || !Array.isArray(body?.members)) return { status: 400, data: { ok: false, error: "Need { group, members[] }" } };
      const res = await sock.groupParticipantsUpdate(body.group, body.members, "remove");
      return ok({ ok: true, res });
    },
    "POST /group/invite": async ({ body }) => {
      if (!body?.group) return { status: 400, data: { ok: false, error: "Need { group }" } };
      const code = await sock.groupInviteCode(body.group);
      return ok({ ok: true, link: `https://chat.whatsapp.com/${code}` });
    },
    "POST /status": async ({ body }) => {
      if (!body?.text) return { status: 400, data: { ok: false, error: "Need { text }" } };
      await sock.sendMessage("status@broadcast", { text: body.text });
      return ok({ ok: true });
    },
    "POST /broadcast": async ({ body }) => {
      if (!Array.isArray(body?.to) || !body?.text) return { status: 400, data: { ok: false, error: "Need { to[], text, delayMs? }" } };
      const delayMs = Math.max(0, Number(body.delayMs ?? 1e3));
      let sent = 0;
      for (const jid of body.to) {
        try {
          await sock.sendMessage(jid, { text: body.text });
          sent++;
        } catch {
        }
        if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
      }
      return ok({ ok: true, sent, total: body.to.length });
    }
  };
}
function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => {
      raw += c;
      if (raw.length > 2e6) req.destroy();
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}
async function createWaPlusServer(sock, opts = {}) {
  const routes = buildRouteTable(sock);
  const log = opts.onLog ?? (() => void 0);
  const server = (0, import_node_http.createServer)(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://localhost");
      const key = `${req.method} ${url.pathname}`;
      res.setHeader("content-type", "application/json");
      if (opts.token) {
        const auth = req.headers.authorization ?? "";
        if (auth !== `Bearer ${opts.token}`) {
          res.statusCode = 401;
          res.end(JSON.stringify({ ok: false, error: "Unauthorized" }));
          return;
        }
      }
      const handler = routes[key];
      if (!handler) {
        res.statusCode = 404;
        res.end(JSON.stringify({ ok: false, error: "Not found", routes: Object.keys(routes) }));
        return;
      }
      const body = req.method === "POST" ? await readBody(req) : {};
      const out = await handler({ body, sock });
      res.statusCode = out.status ?? 200;
      res.end(JSON.stringify(out.data));
    } catch (err) {
      res.statusCode = 500;
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ ok: false, error: err?.message ?? "Internal error" }));
      log(`[waplus-api] ${String(err)}`);
    }
  });
  const host = opts.host ?? "127.0.0.1";
  const port = opts.port ?? 3e3;
  await new Promise((resolve) => server.listen(port, host, resolve));
  return {
    url: `http://${host}:${port}`,
    server,
    close: () => new Promise((resolve, reject) => server.close((e) => e ? reject(e) : resolve()))
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ANIMATIONS,
  ApiError,
  DeliveryQueue,
  Jid,
  LruCache,
  MessageStore,
  STATUS_JID,
  SUPPORTED_SOCKET_PACKAGES,
  ScraperHubError,
  TypedEventBus,
  addMembers,
  addWarning,
  animCountdown,
  animDice,
  animFireworks,
  animHeart,
  animLoading,
  animMatrix,
  animRocket,
  animSpinner,
  animTyping,
  animWave,
  antiLinkWarning,
  approveJoinRequest,
  archiveChat,
  asEphemeral,
  asMiddleware,
  assertCompatibleSocket,
  attachAIBridge,
  attachTranslator,
  attachWebhook,
  automodNotice,
  backupAuthDir,
  backupAuthEncrypted,
  blockUser,
  bold,
  broadcast,
  buildAntiDeleteNotice,
  buildRouteTable,
  buildVCard,
  builtInScraperCatalog,
  bulkSend,
  bulletList,
  callForkAlias,
  capitalize,
  card,
  checkMessage,
  checkOnWhatsApp,
  checkTriviaAnswer,
  chunk,
  clamp,
  cleanPhone,
  codeBlock,
  coinFlipFrames,
  composeGuards,
  cooldown,
  countdownFrames,
  createApiClient,
  createChatBot,
  createHealthMonitor,
  createLeaderboard,
  createLogger,
  createPipeline,
  createRateLimiter,
  createRouter,
  createScheduler,
  createScraperHub,
  createWaPlusScraperHub,
  createWaPlusServer,
  deleteMessage,
  demoteAdmins,
  detectPlatform,
  detectSocketProvider,
  diceFrames,
  divider,
  downloadContent,
  downloadMedia,
  downloadToFile,
  downloadUrl,
  downloadUrlToFile,
  editMessage,
  eightBall,
  ensureAuthDir,
  escape,
  excerpt,
  extensionFromContentType,
  extractSuspiciousLinks,
  extractUrls,
  fetchMediaBuffer,
  fetchNewsletterMeta,
  fetchProfile,
  fireworksFrames,
  flipCoin,
  followNewsletter,
  formatDate,
  formatDuration,
  formatNaira,
  formatPairingCode,
  formatPhone,
  formatPollTally,
  formatTrivia,
  formatUSD,
  forward,
  forwardMany,
  getAvatarUrl,
  getBlocklist,
  getBotJid,
  getBotNumber,
  getCaption,
  getChatJid,
  getDisconnectReason,
  getDisplayName,
  getExtension,
  getGroupAdmins,
  getGroupMeta,
  getInviteCode,
  getInviteLink,
  getJoinRequests,
  getMediaSize,
  getMentions,
  getMessageType,
  getMimetype,
  getParticipantCount,
  getQuoted,
  getQuotedText,
  getSender,
  getText,
  goOffline,
  goOnline,
  groupInfoCard,
  groupOnly,
  guessNumber,
  hasMedia,
  hashString,
  header,
  heartFrames,
  humanDelay,
  humanRead,
  humanReply,
  inspectViewOnce,
  isAudio,
  isBotAdmin,
  isBotMentioned,
  isCompatibleSocket,
  isDocument,
  isForbiddenLink,
  isGroupAdmin,
  isGroupJid,
  isGroupMessage,
  isImage,
  isMeaningfulMessage,
  isNewsletterJid,
  isPoll,
  isReplyTo,
  isSameUser,
  isSenderAdmin,
  isStatusJid,
  isStatusMessage,
  isSticker,
  isUserJid,
  isVideo,
  isViewOnce,
  italic,
  jidToNumber,
  jitter,
  joinWithInvite,
  kickMembers,
  leaveGroup,
  loadingBarFrames,
  loginHint,
  markChatUnread,
  markRead,
  matrixFrames,
  mention,
  mentionAll,
  mentionTag,
  menu,
  minArgs,
  mono,
  muteChat,
  muteNewsletter,
  normalizePhone,
  numberedList,
  ownerOnly,
  parseCallEvent,
  parseCommand,
  parseDuration,
  pick,
  pinChat,
  pinMessage,
  playAnimation,
  playNamed,
  playRps,
  prettyPairingCode,
  previewCard,
  printQrHint,
  privateOnly,
  probeSocketCapabilities,
  progressBar,
  promoteAdmins,
  quote,
  randomFact,
  randomInt,
  randomJoke,
  randomQuote,
  randomTrivia,
  react,
  renderGreeting,
  reply,
  replyPoll,
  replySticker,
  request,
  requestPairingCode,
  resetWarnings,
  resolveBaileysImport,
  resolveShortUrl,
  restoreAuthEncrypted,
  retry,
  revokeInvite,
  rocketFrames,
  rollDice,
  rpsMessage,
  scrapeArticle,
  scrapeGitHubRepo,
  scrapeGitHubUser,
  scrapeImages,
  scrapeJson,
  scrapeLinks,
  scrapeMetaTags,
  scrapeNpm,
  scrapeOpenGraph,
  scrapePreviewCard,
  scrapeSocialPost,
  scrapeTikTok,
  scrapeYouTube,
  send,
  sendAudio,
  sendContact,
  sendContacts,
  sendDocument,
  sendImage,
  sendLiveLocation,
  sendLocation,
  sendPoll,
  sendStatusImage,
  sendStatusText,
  sendStatusVideo,
  sendSticker,
  sendStickerFromUrl,
  sendToChannel,
  sendVideo,
  sendVoiceNote,
  setBio,
  setDisappearingMessages,
  setPresence,
  setProfileName,
  shouldReconnect,
  shuffle,
  simulateRecording,
  simulateTyping,
  sleep,
  slotsFrames,
  smallCaps,
  spinnerFrames,
  starMessage,
  startGuessGame,
  stickerAttribution,
  strike,
  suppliedScraperCatalog,
  table,
  tallyPollUpdates,
  timeAgo,
  toGroupJid,
  toMentions,
  toUserJid,
  truncate,
  typingDotsFrames,
  typingDurationFor,
  uid,
  unblockUser,
  unfollowNewsletter,
  universalFollowNewsletter,
  universalRequestPairingCode,
  universalUnfollowNewsletter,
  unmuteChat,
  unmuteNewsletter,
  unreact,
  updateDescription,
  updateGroupSetting,
  updateSubject,
  validateScrapeUrl,
  validateStickerBuffer,
  viewOnceNotice,
  waitForOpen,
  watchAntiDelete,
  watchAutoReact,
  watchAutoRead,
  watchCalls,
  watchGroupGreetings,
  waveFrames
});
//# sourceMappingURL=index.cjs.map