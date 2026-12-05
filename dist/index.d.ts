import { WASocket, AnyMessageContent, WAMessage, proto, GroupMetadata, ConnectionState } from '@whiskeysockets/baileys';
import { Server } from 'node:http';

/**
 * Core types for waplus
 */
type Jid$1 = string;
type PhoneNumber = string;
interface NormalizedPhone {
    /** E.164 format without + (e.g. 2348012345678) */
    e164: string;
    /** Full JID for WhatsApp (e.g. 2348012345678@s.whatsapp.net) */
    jid: string;
    /** Country code (e.g. 234) */
    countryCode: string;
    /** National number without country code */
    national: string;
    /** Whether the number is valid */
    isValid: boolean;
    /** Detected country if known */
    country?: 'NG' | 'US' | 'GH' | 'KE' | 'ZA' | 'OTHER';
}
interface ReplyOptions {
    /** Quote the original message */
    quoted?: boolean;
    /** Mentions to include */
    mentions?: string[];
    /** Ephemeral / disappearing message duration in seconds */
    ephemeral?: number;
}
interface SendOptions extends ReplyOptions {
    /** Simulate typing before sending */
    typing?: boolean | number;
    /** Random delay range in ms before sending [min, max] */
    delay?: [number, number];
}
interface StickerOptions {
    /** Pack name shown in sticker info */
    pack?: string;
    /** Author name shown in sticker info */
    author?: string;
    /** Categories / emojis */
    categories?: string[];
    /** Quality 0-100 */
    quality?: number;
}
interface HumanOptions {
    /** Min delay in ms */
    min?: number;
    /** Max delay in ms */
    max?: number;
}

/**
 * waplus — JID & Phone Number utilities
 * The cleanest way to handle WhatsApp identifiers and phone numbers.
 */

/**
 * Clean a phone number string — remove spaces, dashes, parentheses, plus signs etc.
 */
declare function cleanPhone(input: string): string;
/**
 * Normalize any phone number input into a consistent structure.
 * Handles Nigerian numbers extremely well (0xxxxxxxxxx, +234, 234, etc.)
 *
 * @example
 * normalizePhone('08012345678')        // Nigerian local
 * normalizePhone('+234 801 234 5678')  // International
 * normalizePhone('2348012345678')      // Already E.164-ish
 */
declare function normalizePhone(input: string | number): NormalizedPhone;
/**
 * Convert anything (phone, jid, lid) into a proper user JID.
 */
declare function toUserJid(input: string | number): Jid$1;
/**
 * Convert to a group JID (adds @g.us if needed)
 */
declare function toGroupJid(input: string): Jid$1;
/**
 * Check if a JID is a user (not group/broadcast/etc)
 */
declare function isUserJid(jid: string): boolean;
/**
 * Check if a JID is a group
 */
declare function isGroupJid(jid: string): boolean;
/**
 * Check if a JID is a newsletter/channel
 */
declare function isNewsletterJid(jid: string): boolean;
/**
 * Check if a JID is status broadcast
 */
declare function isStatusJid(jid: string): boolean;
/**
 * Extract the raw number/id part from a JID
 */
declare function jidToNumber(jid: string): string;
/**
 * Compare two JIDs / phones for equality (handles different formats)
 */
declare function isSameUser(a: string | number, b: string | number): boolean;
/**
 * Format a number nicely for display (especially Nigerian numbers)
 * @example formatPhone('2348012345678') → '+234 801 234 5678'
 */
declare function formatPhone(input: string | number, style?: 'international' | 'national'): string;
/**
 * Create a mention-friendly JID list from mixed inputs
 */
declare function toMentions(...inputs: (string | number)[]): string[];
declare const Jid: {
    readonly USER_SUFFIX: "@s.whatsapp.net";
    readonly GROUP_SUFFIX: "@g.us";
    readonly LID_SUFFIX: "@lid";
    readonly NEWSLETTER_SUFFIX: "@newsletter";
    readonly STATUS: "status@broadcast";
};

/**
 * waplus — Message helpers 0.2.0
 * Beautiful, chainable, low-friction message APIs on top of Baileys.
 *
 * 0.2.0 adds: quoted-message helpers, mention extraction,
 * message-type detection, rich senders (image/video/audio/
 * document/ptt), broadcast, read receipts, pin/star.
 */

type Sock$6 = WASocket;
/** Extract the clean text content from a Baileys message. */
declare function getText(message: WAMessage | proto.IWebMessageInfo | null | undefined): string;
/** Get the sender JID (handles both individual and group messages cleanly) */
declare function getSender(message: WAMessage): string;
/** Get the chat JID (the conversation the message belongs to) */
declare function getChatJid(message: WAMessage): string;
/** Check if message is from a group */
declare function isGroupMessage(message: WAMessage): boolean;
/** Best-effort message type: 'text' | 'image' | 'video' | ... */
declare function getMessageType(message: WAMessage): string;
/** Get the quoted (replied-to) message, if any. */
declare function getQuoted(message: WAMessage): any;
/** Text of the quoted message (empty string when not a reply). */
declare function getQuotedText(message: WAMessage): string;
/** JIDs mentioned in this message (from contextInfo). */
declare function getMentions(message: WAMessage): string[];
/** Is the bot mentioned in this message? */
declare function isBotMentioned(message: WAMessage, botJid: string): boolean;
/** Does this message reply to `target` (by stanzaId)? */
declare function isReplyTo(message: WAMessage, target: WAMessage): boolean;
/** Safely reply to a message with excellent defaults. */
declare function reply(sock: Sock$6, message: WAMessage, content: string | AnyMessageContent, options?: ReplyOptions): Promise<WAMessage | undefined>;
/** Send a message with optional human-like behavior (typing + delay) */
declare function send(sock: Sock$6, jid: string, content: string | AnyMessageContent, options?: SendOptions): Promise<WAMessage | undefined>;
/** React to a message with an emoji */
declare function react(sock: Sock$6, message: WAMessage, emoji: string): Promise<WAMessage | undefined>;
/** Remove a reaction */
declare function unreact(sock: Sock$6, message: WAMessage): Promise<WAMessage | undefined>;
/** Mention users inside a text message easily. */
declare function mention(sock: Sock$6, jid: string, text: string, users: (string | number)[], options?: SendOptions): Promise<WAMessage | undefined>;
/** Mention every participant (group tag-all). Pass participant JIDs. */
declare function mentionAll(sock: Sock$6, jid: string, text: string, participants: string[], options?: SendOptions): Promise<WAMessage | undefined>;
/** Edit a previously sent message (if still editable) */
declare function editMessage(sock: Sock$6, original: WAMessage, newText: string): Promise<WAMessage | undefined>;
/** Delete a message for everyone (where possible) */
declare function deleteMessage(sock: Sock$6, message: WAMessage): Promise<WAMessage | undefined>;
/** Forward a message */
declare function forward(sock: Sock$6, jid: string, message: WAMessage, force?: boolean): Promise<WAMessage | undefined>;
/** Forward one message to many chats with pacing. */
declare function forwardMany(sock: Sock$6, jids: string[], message: WAMessage, opts?: {
    delayMs?: number;
}): Promise<Array<WAMessage | undefined>>;
/** Broadcast text to many chats (sequential, rate-safe). */
declare function broadcast(sock: Sock$6, jids: string[], content: string | AnyMessageContent, opts?: {
    delayMs?: number;
}): Promise<Array<WAMessage | undefined>>;
declare function sendImage(sock: Sock$6, jid: string, image: Buffer | {
    url: string;
}, opts?: {
    caption?: string;
    quoted?: WAMessage;
    mentions?: string[];
}): Promise<WAMessage | undefined>;
declare function sendVideo(sock: Sock$6, jid: string, video: Buffer | {
    url: string;
}, opts?: {
    caption?: string;
    gif?: boolean;
    quoted?: WAMessage;
    mentions?: string[];
}): Promise<WAMessage | undefined>;
declare function sendAudio(sock: Sock$6, jid: string, audio: Buffer | {
    url: string;
}, opts?: {
    ptt?: boolean;
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Voice note shorthand (ptt = true). */
declare function sendVoiceNote(sock: Sock$6, jid: string, audio: Buffer | {
    url: string;
}, opts?: {
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
declare function sendDocument(sock: Sock$6, jid: string, document: Buffer | {
    url: string;
}, opts?: {
    fileName?: string;
    mimetype?: string;
    caption?: string;
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Mark chat as read up to the given message. */
declare function markRead(sock: Sock$6, message: WAMessage): Promise<void>;
/** Pin / unpin a message (Baileys >= 6.7 where supported). */
declare function pinMessage(sock: Sock$6, message: WAMessage, pin?: boolean): Promise<void>;
/** Star / unstar a message. */
declare function starMessage(sock: Sock$6, message: WAMessage, star?: boolean): Promise<void>;
declare function hasMedia(message: WAMessage): boolean;
declare function isImage(message: WAMessage): boolean;
declare function isVideo(message: WAMessage): boolean;
declare function isAudio(message: WAMessage): boolean;
declare function isSticker(message: WAMessage): boolean;
declare function isDocument(message: WAMessage): boolean;
declare function isPoll(message: WAMessage): boolean;

/**
 * waplus — Media helpers 0.2.0
 * Download WhatsApp media + URL → media + type detection.
 */

declare function downloadMedia(message: WAMessage, sock?: WASocket): Promise<Buffer>;
declare function downloadToFile(message: WAMessage, options?: {
    dir?: string;
    filename?: string;
    sock?: WASocket;
}): Promise<string>;
declare function getExtension(message: WAMessage): string;
declare function getMimetype(message: WAMessage): string | undefined;
declare function downloadContent(mediaMessage: proto.Message.IImageMessage | proto.Message.IVideoMessage | proto.Message.IAudioMessage | proto.Message.IStickerMessage | proto.Message.IDocumentMessage, type: 'image' | 'video' | 'audio' | 'sticker' | 'document'): Promise<Buffer>;
declare function getCaption(message: WAMessage): string;
/** Size in bytes of the media payload (0 when text-only). */
declare function getMediaSize(message: WAMessage): number;
/** Download any http(s) URL into a Buffer capped at maxBytes (for stickers/media pipeline). */
declare function fetchMediaBuffer(url: string, opts?: {
    timeoutMs?: number;
    maxBytes?: number;
}): Promise<Buffer>;
/** True when the message holds any view-once media. */
declare function isViewOnce(message: WAMessage): boolean;

/**
 * waplus — Stickers 0.2.0
 * Create + send WebP stickers without native deps.
 *
 * Baileys sends stickers as `sticker: { url | Buffer }`.
 * These helpers wrap that with validation, URL downloading,
 * pack/author metadata, and graceful error messages.
 */

interface StickerMeta {
    pack?: string;
    author?: string;
    categories?: string[];
    quality?: number;
}
type Sock$5 = {
    sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>;
};
/** Validate a sticker buffer (webp/mp4 hint + size guard). */
declare function validateStickerBuffer(buf: Buffer): {
    ok: boolean;
    reason?: string;
};
/** Send a sticker from a Buffer (webp recommended). */
declare function sendSticker(sock: Sock$5, jid: string, sticker: Buffer, meta?: StickerMeta, opts?: {
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Download an image/video URL then send it as a sticker. */
declare function sendStickerFromUrl(sock: Sock$5, jid: string, url: string, meta?: StickerMeta, opts?: {
    quoted?: WAMessage;
    timeoutMs?: number;
}): Promise<WAMessage | undefined>;
/** Reply to a message with a sticker. */
declare function replySticker(sock: Sock$5, message: WAMessage, sticker: Buffer, meta?: StickerMeta): Promise<WAMessage | undefined>;
/** Build EXIF-friendly pack attribution text (for logs / captions). */
declare function stickerAttribution(meta?: StickerMeta): string;

/**
 * waplus — Human-like behavior 0.2.0
 * Typing/recording presence, delays, jitter, rate limiting,
 * plus online/offline presence and "read then type" flows.
 */

declare function sleep(ms: number): Promise<void>;
declare function randomInt(min: number, max: number): number;
declare function humanDelay(minMs?: number, maxMs?: number): Promise<void>;
declare function simulateTyping(sock: WASocket, jid: string, durationMs?: number): Promise<void>;
declare function simulateRecording(sock: WASocket, jid: string, durationMs?: number): Promise<void>;
declare function humanRead(sock: WASocket, keys: Parameters<WASocket['readMessages']>[0], delayMs?: number): Promise<void>;
declare function createRateLimiter(minIntervalMs?: number): <T>(fn: () => Promise<T>) => Promise<T>;
declare function jitter(baseMs: number, variance?: number): number;
/** Appear online in a chat. */
declare function goOnline(sock: WASocket, jid: string): Promise<void>;
/** Appear offline / paused in a chat. */
declare function goOffline(sock: WASocket, jid: string): Promise<void>;
/** Typing duration scaled to reply length (~40wpm + jitter). */
declare function typingDurationFor(text: string, opts?: {
    min?: number;
    max?: number;
    wpm?: number;
}): number;
/** Read → typing (scaled to reply) → ready to send. The full human illusion. */
declare function humanReply(sock: WASocket, jid: string, replyText: string): Promise<void>;

/**
 * waplus — Lightweight but powerful command system
 * Prefixes, aliases, middleware, permissions, help generation.
 */

interface ParsedCommand {
    /** Original full text */
    text: string;
    /** The command name (without prefix, resolved from alias if any) */
    command: string;
    /** Arguments as array of strings */
    args: string[];
    /** Everything after the command as a single string */
    argString: string;
    /** The prefix that was used */
    prefix: string;
    /** Sender JID */
    sender: string;
    /** Whether it came from a group */
    isGroup: boolean;
    /** Original message */
    message: WAMessage;
}
type CommandHandler = (ctx: ParsedCommand) => void | Promise<void>;
interface CommandMeta {
    /** Primary command name */
    name: string;
    /** Alternative names */
    aliases?: string[];
    /** Short description for help */
    description?: string;
    /** Usage example */
    usage?: string;
    /** Category for grouping in help */
    category?: string;
}
interface CommandOptions {
    /** Allowed prefixes (default: ['.', '!', '/', '#']) */
    prefixes?: string[];
    /** Case insensitive matching (default: true) */
    caseInsensitive?: boolean;
    /** Only allow these senders (JIDs or numbers) */
    allowlist?: string[];
    /** Block these senders */
    blocklist?: string[];
}
/**
 * Parse a message into a command context.
 * Returns null if the message is not a command.
 */
declare function parseCommand(message: WAMessage, options?: CommandOptions): ParsedCommand | null;
/**
 * Create a powerful command router with aliases, middleware, and help.
 */
declare function createRouter(options?: CommandOptions): {
    /**
     * Register a command.
     * Supports string name or full meta object with aliases/description.
     */
    on(nameOrMeta: string | CommandMeta, handler: CommandHandler): /*elided*/ any;
    /**
     * Add middleware that runs before every command.
     * Return false to stop processing.
     */
    use(mw: (ctx: ParsedCommand) => boolean | Promise<boolean>): /*elided*/ any;
    /**
     * Try to handle an incoming message.
     * Returns true if a command was handled.
     */
    handle(message: WAMessage): Promise<boolean>;
    /**
     * Get all registered primary command names
     */
    readonly commands: string[];
    /**
     * Get full command metadata (for building help menus)
     */
    getCommandsMeta(): CommandMeta[];
    /**
     * Generate a clean help text for all registered commands.
     */
    help(title?: string): string;
};

/**
 * waplus — Guards & access control
 * Owner checks, cooldowns, and permission helpers for commands and pipelines.
 */

type GuardResult = true | string;
/**
 * Create an owner-only guard.
 * Returns true if allowed, or an error message string if blocked.
 */
declare function ownerOnly(owners: (string | number)[]): (ctx: ParsedCommand) => GuardResult;
/**
 * Create a cooldown guard (per sender per command).
 * @param seconds Cooldown duration in seconds
 */
declare function cooldown(seconds: number): (ctx: ParsedCommand) => GuardResult;
/**
 * Group-only guard
 */
declare function groupOnly(ctx: ParsedCommand): GuardResult;
/**
 * Private chat only guard
 */
declare function privateOnly(ctx: ParsedCommand): GuardResult;
/**
 * Require minimum number of arguments
 */
declare function minArgs(count: number, usage?: string): (ctx: ParsedCommand) => GuardResult;
/**
 * Compose multiple guards. First failure wins.
 */
declare function composeGuards(...guards: Array<(ctx: ParsedCommand) => GuardResult | Promise<GuardResult>>): (ctx: ParsedCommand) => Promise<GuardResult>;
/**
 * Apply a guard as router middleware (sends error reply via callback)
 */
declare function asMiddleware(guard: (ctx: ParsedCommand) => GuardResult | Promise<GuardResult>, onBlock?: (ctx: ParsedCommand, reason: string) => void | Promise<void>): (ctx: ParsedCommand) => Promise<boolean>;

/**
 * waplus — Group helpers 0.2.0
 * Metadata + full moderation toolkit (promote/demote/kick,
 * subject/description/settings, invites, join-request approval).
 */

declare function getGroupMeta(sock: WASocket, jid: string): Promise<GroupMetadata>;
declare function isGroupAdmin(sock: WASocket, groupJid: string, userJid: string): Promise<boolean>;
declare function isBotAdmin(sock: WASocket, groupJid: string): Promise<boolean>;
declare function getGroupAdmins(sock: WASocket, groupJid: string): Promise<string[]>;
declare function getParticipantCount(sock: WASocket, groupJid: string): Promise<number>;
declare function isSenderAdmin(sock: WASocket, message: WAMessage): Promise<boolean>;
/** Kick members (bot must be admin). */
declare function kickMembers(sock: WASocket, groupJid: string, members: string[]): Promise<void>;
/** Add members (works when group allows / numbers are reachable). */
declare function addMembers(sock: WASocket, groupJid: string, members: string[]): Promise<void>;
/** Promote members to admin. */
declare function promoteAdmins(sock: WASocket, groupJid: string, members: string[]): Promise<void>;
/** Demote admins back to members. */
declare function demoteAdmins(sock: WASocket, groupJid: string, members: string[]): Promise<void>;
/** Change group subject (title). */
declare function updateSubject(sock: WASocket, groupJid: string, subject: string): Promise<void>;
/** Change group description. */
declare function updateDescription(sock: WASocket, groupJid: string, description: string): Promise<void>;
/** Lock / unlock group settings. */
declare function updateGroupSetting(sock: WASocket, groupJid: string, setting: 'announcement' | 'not_announcement' | 'locked' | 'unlocked'): Promise<void>;
/** Leave a group. */
declare function leaveGroup(sock: WASocket, groupJid: string): Promise<void>;
/** Get (or create) the group invite code. */
declare function getInviteCode(sock: WASocket, groupJid: string): Promise<string>;
/** Build a full invite link from the code. */
declare function getInviteLink(sock: WASocket, groupJid: string): Promise<string>;
/** Revoke the current invite link. */
declare function revokeInvite(sock: WASocket, groupJid: string): Promise<string>;
/** Join a group via invite code. */
declare function joinWithInvite(sock: WASocket, code: string): Promise<string | undefined>;
/** Approve / reject pending join requests. */
declare function approveJoinRequest(sock: WASocket, groupJid: string, participant: string, approve?: boolean): Promise<void>;
/** List pending join requests (where supported). */
declare function getJoinRequests(sock: WASocket, groupJid: string): Promise<any[]>;
/** Group summary card for help / info commands. */
declare function groupInfoCard(sock: WASocket, groupJid: string): Promise<string>;

/**
 * waplus — Channels / Newsletters 0.2.0
 * Thin, version-tolerant wrappers around Baileys newsletter APIs.
 *
 * Baileys newsletter method names drift between releases
 * (`newsletterFollow` vs `newsletterSubscribeWithInvite` etc),
 * so every helper here feature-detects and throws a helpful
 * error instead of crashing on an older/newer Baileys.
 */

type Sock$4 = Record<string, any>;
/** Follow a channel. Accepts invite code or full JID. */
declare function followNewsletter(sock: Sock$4, idOrInvite: string): Promise<any>;
/** Unfollow a channel. */
declare function unfollowNewsletter(sock: Sock$4, idOrInvite: string): Promise<any>;
/** Fetch channel metadata. */
declare function fetchNewsletterMeta(sock: Sock$4, idOrInvite: string, role?: string): Promise<any>;
/** Send a plain-text update to a channel you admin. */
declare function sendToChannel(sock: Sock$4, channelJid: string, text: string, opts?: {
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Mute / unmute channel notifications. */
declare function muteNewsletter(sock: Sock$4, jid: string): Promise<any>;
declare function unmuteNewsletter(sock: Sock$4, jid: string): Promise<any>;

/**
 * waplus — Status / Stories 0.2.0
 * Post text/photo/video statuses + read helpers.
 */

type Sock$3 = {
    sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>;
};
declare const STATUS_JID = "status@broadcast";
declare function sendStatusText(sock: Sock$3, text: string, opts?: {
    backgroundColor?: string;
    font?: number;
}): Promise<WAMessage | undefined>;
declare function sendStatusImage(sock: Sock$3, image: Buffer | {
    url: string;
}, caption?: string): Promise<WAMessage | undefined>;
declare function sendStatusVideo(sock: Sock$3, video: Buffer | {
    url: string;
}, caption?: string): Promise<WAMessage | undefined>;
/** Is this message a status update? */
declare function isStatusMessage(message: WAMessage): boolean;

/**
 * waplus — Contacts & vCards 0.2.0
 */

type Sock$2 = {
    sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>;
    onWhatsApp?: (...jids: string[]) => Promise<Array<{
        jid: string;
        exists: boolean;
    }>>;
};
/** Build a minimal vCard string. */
declare function buildVCard(phone: string | number, displayName: string, org?: string): string;
/** Send a single contact card. */
declare function sendContact(sock: Sock$2, jid: string, phone: string | number, displayName: string, opts?: {
    quoted?: WAMessage;
    org?: string;
}): Promise<WAMessage | undefined>;
/** Send multiple contacts in one message. */
declare function sendContacts(sock: Sock$2, jid: string, list: Array<{
    phone: string | number;
    name: string;
    org?: string;
}>, opts?: {
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Pretty display name: pushName → notify → number fallback. */
declare function getDisplayName(message: WAMessage, fallback?: string): string;
/** Check if numbers are on WhatsApp (requires socket with onWhatsApp). */
declare function checkOnWhatsApp(sock: Sock$2, phones: Array<string | number>): Promise<Array<{
    phone: string;
    jid: string;
    exists: boolean;
}>>;

/**
 * waplus — Locations 0.2.0
 */

type Sock$1 = {
    sendMessage: (jid: string, content: any, opts?: any) => Promise<WAMessage | undefined>;
};
/** Send a static location pin. */
declare function sendLocation(sock: Sock$1, jid: string, latitude: number, longitude: number, opts?: {
    name?: string;
    address?: string;
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;
/** Send a live location (WhatsApp renders countdown). */
declare function sendLiveLocation(sock: Sock$1, jid: string, latitude: number, longitude: number, opts?: {
    durationSeconds?: number;
    caption?: string;
    quoted?: WAMessage;
}): Promise<WAMessage | undefined>;

/**
 * waplus — Privacy 0.2.0
 * Block / unblock + blocklist wrappers.
 */
type Sock = Record<string, any>;
declare function blockUser(sock: Sock, jid: string): Promise<void>;
declare function unblockUser(sock: Sock, jid: string): Promise<void>;
declare function getBlocklist(sock: Sock): Promise<string[]>;

/**
 * waplus — Lightweight in-memory message store 0.2.0
 * Reply context, anti-delete patterns, recent history,
 * keyword search, per-chat queries, TTL + LRU eviction.
 */

interface StoreOptions {
    maxSize?: number;
    ttlMs?: number;
}
declare class MessageStore {
    private readonly map;
    private readonly maxSize;
    private readonly ttlMs;
    constructor(options?: StoreOptions);
    set(message: WAMessage): void;
    get(message: WAMessage): WAMessage | undefined;
    getById(remoteJid: string, id: string): WAMessage | undefined;
    has(message: WAMessage): boolean;
    delete(message: WAMessage): boolean;
    get size(): number;
    clear(): void;
    /** Most recent N messages (newest last). */
    recent(limit?: number): WAMessage[];
    /** All messages in one chat (bounded, newest last). */
    byChat(remoteJid: string, limit?: number): WAMessage[];
    /** Case-insensitive text search across cached messages. */
    search(query: string, limit?: number): WAMessage[];
    /** Anti-delete lookup: was this deleted message cached? */
    resolveDeleted(remoteJid: string, id: string): WAMessage | undefined;
    private cleanup;
}

/**
 * waplus — Message pipeline
 * Global middleware chain for all incoming messages (not just commands).
 */

type MessageContext = {
    message: WAMessage;
    /** Stop further middleware / handlers */
    stop: () => void;
    /** Whether stop() was called */
    stopped: boolean;
};
type MessageMiddleware = (ctx: MessageContext) => void | boolean | Promise<void | boolean>;
/**
 * Create a message processing pipeline.
 *
 * @example
 * const pipeline = createPipeline()
 * pipeline.use(async (ctx) => {
 *   if (ctx.message.key.fromMe) return false // block
 * })
 * pipeline.use(async (ctx) => {
 *   await router.handle(ctx.message)
 * })
 *
 * // In messages.upsert:
 * await pipeline.run(message)
 */
declare function createPipeline(options?: {
    skipNonMeaningful?: boolean;
}): {
    use(mw: MessageMiddleware): /*elided*/ any;
    run(message: WAMessage): Promise<boolean>;
    readonly length: number;
};

/**
 * waplus — Poll helpers
 * Create and work with WhatsApp polls cleanly.
 */

interface PollOptions {
    /** Allow multiple answers */
    selectableCount?: number;
    /** Quote a message */
    quoted?: WAMessage;
}
/**
 * Send a poll.
 * @example
 * await sendPoll(sock, jid, 'Favorite language?', ['TypeScript', 'Go', 'Rust'])
 */
declare function sendPoll(sock: WASocket, jid: string, name: string, values: string[], options?: PollOptions): Promise<WAMessage | undefined>;
/**
 * Reply to a message with a poll.
 */
declare function replyPoll(sock: WASocket, message: WAMessage, name: string, values: string[], options?: Omit<PollOptions, 'quoted'>): Promise<WAMessage | undefined>;

/**
 * waplus — Session helpers
 * Small utilities around auth state and connection lifecycle.
 */
/**
 * Ensure an auth directory exists.
 */
declare function ensureAuthDir(dir?: string): Promise<string>;
/**
 * Backup a multi-file auth directory to a timestamped folder.
 * Returns the backup path.
 */
declare function backupAuthDir(authDir?: string, backupRoot?: string): Promise<string>;
/**
 * Extract a clean bot number from sock.user.id
 * (strips device suffix like :XX)
 */
declare function getBotNumber(sockUserId: string | undefined | null): string | null;
/**
 * Build the bot's user JID from sock.user
 */
declare function getBotJid(sockUserId: string | undefined | null): string | null;

/**
 * waplus — Auth / pairing helpers 0.2.0
 * QR + pairing-code conveniences so you never dig
 * through Baileys connection events again.
 */
interface PairingOptions {
    timeoutMs?: number;
}
/** Request a pairing code for a phone number (no QR scan needed). */
declare function requestPairingCode(sock: {
    requestPairingCode: (phone: string) => Promise<string | undefined>;
}, phone: string | number, _opts?: PairingOptions): Promise<string>;
/** Format an 8-char pairing code as XXXX-XXXX (easier to read on camera). */
declare function formatPairingCode(code: string): string;
/** Print a terminal-friendly QR hint (Baileys still owns actual QR data). */
declare function printQrHint(qr?: string): void;

/**
 * waplus — WhatsApp text formatting 0.2.0
 * Bold/italic/cards + tables, headers, quotes, mentions,
 *spoiler-safe helpers and pretty dividers.
 */
declare function bold(text: string): string;
declare function italic(text: string): string;
declare function strike(text: string): string;
declare function mono(text: string): string;
declare function codeBlock(text: string, language?: string): string;
declare function quote(text: string): string;
declare function card(fields: Record<string, string | number | boolean | null | undefined>, title?: string): string;
declare function numberedList(items: string[]): string;
declare function bulletList(items: string[]): string;
declare function progressBar(current: number, total: number, width?: number): string;
declare function mentionTag(jidOrNumber: string): string;
/** Section header with divider. */
declare function header(title: string, char?: string): string;
/** Thin divider line. */
declare function divider(char?: string, width?: number): string;
/** Key-value table using monospace alignment. */
declare function table(rows: string[][], opts?: {
    padding?: number;
}): string;
/** Title + body + footer menu block. */
declare function menu(title: string, sections: Record<string, string[]>, footer?: string): string;
/** Escape WhatsApp markdown so user input can't break formatting. */
declare function escape(text: string): string;
/** Clamp + ellipsis for long bot replies. */
declare function excerpt(text: string, max?: number): string;
/** Fancy small-caps style heading (unicode, safe to send). */
declare function smallCaps(text: string): string;

/**
 * waplus — resilient HTTP helpers for bot integrations.
 * Keeps API calls predictable with timeouts, retries, and typed responses.
 */
interface ApiRequestOptions extends RequestInit {
    timeoutMs?: number;
    retries?: number;
    retryDelayMs?: number;
}
interface ApiClientOptions {
    baseUrl?: string;
    headers?: Record<string, string>;
    timeoutMs?: number;
    retries?: number;
}
declare class ApiError extends Error {
    readonly status: number;
    readonly body?: unknown | undefined;
    constructor(message: string, status: number, body?: unknown | undefined);
}
declare function request<T = unknown>(url: string, options?: ApiRequestOptions): Promise<T>;
declare function createApiClient(options?: ApiClientOptions): {
    request<T = unknown>(path: string, requestOptions?: ApiRequestOptions): Promise<T>;
    get<T = unknown>(path: string, requestOptions?: ApiRequestOptions): Promise<T>;
    post<T = unknown>(path: string, body: unknown, requestOptions?: ApiRequestOptions): Promise<T>;
};

/**
 * waplus — safe URL download helpers for bot media pipelines.
 */
interface DownloadOptions {
    directory?: string;
    filename?: string;
    maxBytes?: number;
    timeoutMs?: number;
    headers?: Record<string, string>;
}
interface DownloadResult {
    path: string;
    filename: string;
    contentType: string | null;
    bytes: number;
}
declare function downloadUrl(url: string, options?: DownloadOptions): Promise<Buffer>;
declare function downloadUrlToFile(url: string, options?: DownloadOptions): Promise<DownloadResult>;
declare function extensionFromContentType(contentType: string | null): string;

/**
 * waplus — Scrapers 0.30.0
 * ─────────────────────────────────────────────
 * Dependency-free web scrapers for WhatsApp bots.
 * Open Graph + article extraction + platform resolvers
 * (YouTube / TikTok / Instagram / X / GitHub / npm)
 * + WhatsApp-ready preview cards.
 *
 * Requests are bounded and restricted to public HTTP(S) destinations.
 * No puppeteer/cheerio/jsdom dependency is required.
 */
interface ScrapeOptions {
    timeoutMs?: number;
    maxBytes?: number;
    headers?: Record<string, string>;
    signal?: AbortSignal;
    maxRedirects?: number;
}
interface LinkPreview {
    url: string;
    title?: string;
    description?: string;
    image?: string;
    siteName?: string;
    author?: string;
    type?: string;
    publishedTime?: string;
    favicon?: string;
}
interface Article {
    url: string;
    title?: string;
    author?: string;
    description?: string;
    image?: string;
    publishedTime?: string;
    siteName?: string;
    paragraphs: string[];
    text: string;
}
interface YouTubeMeta {
    url: string;
    videoId: string | null;
    title?: string;
    author?: string;
    thumbnail?: string;
    embedUrl?: string;
}
interface TikTokMeta {
    url: string;
    videoId: string | null;
    title?: string;
    author?: string;
    thumbnail?: string;
    embedUrl?: string;
    /** @deprecated Always empty in 0.30; WaPlus does not generate watermark-removal URLs. */
    noWatermarkCandidates: string[];
}
interface SocialPost {
    platform: 'instagram' | 'x' | 'tiktok' | 'youtube' | 'unknown';
    url: string;
    id: string | null;
    title?: string;
    author?: string;
    thumbnail?: string;
}
interface GitHubUser {
    login: string;
    name?: string;
    bio?: string;
    followers?: number;
    following?: number;
    public_repos?: number;
    avatar_url?: string;
    html_url?: string;
    [key: string]: unknown;
}
interface GitHubRepo {
    full_name: string;
    description?: string;
    stargazers_count?: number;
    forks_count?: number;
    language?: string;
    html_url?: string;
    [key: string]: unknown;
}
interface NpmMeta {
    name: string;
    version: string;
    description?: string;
    homepage?: string;
    license?: string;
    [key: string]: unknown;
}
/** Reject local, private, reserved, credential-bearing, and non-HTTP targets. */
declare function validateScrapeUrl(input: string | URL): Promise<URL>;
/** Extract Open Graph / meta preview for any public URL. */
declare function scrapeOpenGraph(url: string, options?: ScrapeOptions): Promise<LinkPreview>;
/** De-duplicated http(s) URLs inside free text. */
declare function extractUrls(text: string): string[];
/** GET a JSON endpoint with timeout + byte cap. Throws if not JSON. */
declare function scrapeJson<T = unknown>(url: string, options?: ScrapeOptions): Promise<T>;
/** All meta tags on a page as a flat object (great for debugging embeds). */
declare function scrapeMetaTags(url: string, options?: ScrapeOptions): Promise<Record<string, string>>;
/** Readable article: title + clean paragraphs (no heavy readability dep). */
declare function scrapeArticle(url: string, options?: ScrapeOptions): Promise<Article>;
/** Every absolute image URL found in the HTML (og:image first). */
declare function scrapeImages(url: string, options?: ScrapeOptions): Promise<string[]>;
/** Every absolute outbound link on the page. */
declare function scrapeLinks(url: string, options?: ScrapeOptions): Promise<string[]>;
/** Follow redirects and return the final URL (for short links like bit.ly). */
declare function resolveShortUrl(url: string, options?: ScrapeOptions): Promise<string>;
declare function detectPlatform(url: string): SocialPost['platform'];
/** YouTube via official oEmbed (no API key). Falls back to OG scrape. */
declare function scrapeYouTube(url: string, options?: ScrapeOptions): Promise<YouTubeMeta>;
/** TikTok public metadata via oEmbed; does not generate media download URLs. */
declare function scrapeTikTok(url: string, options?: ScrapeOptions): Promise<TikTokMeta>;
/** Instagram / X posts via Open Graph (login-walled pages degrade gracefully). */
declare function scrapeSocialPost(url: string, options?: ScrapeOptions): Promise<SocialPost>;
/** GitHub user via public API (no token). */
declare function scrapeGitHubUser(username: string, options?: ScrapeOptions): Promise<GitHubUser>;
/** GitHub repo via public API (no token). */
declare function scrapeGitHubRepo(owner: string, repo: string, options?: ScrapeOptions): Promise<GitHubRepo>;
/** npm package metadata via registry. */
declare function scrapeNpm(pkg: string, options?: ScrapeOptions): Promise<NpmMeta>;
/** Turn any LinkPreview into a pretty WhatsApp card (bold title + fields). */
declare function previewCard(preview: LinkPreview, opts?: {
    showFavicon?: boolean;
}): string;
/** One-liner: scrape a URL and return a WhatsApp-ready card. Never throws empty. */
declare function scrapePreviewCard(url: string, options?: ScrapeOptions): Promise<string>;

/**
 * Provider-neutral scraper hub.
 *
 * The hub intentionally does not import community scraper code. Integrations are
 * registered by the application, so optional providers cannot add surprise
 * network calls, dependencies, or licensing obligations to WaPlus itself.
 */
type ScraperCategory = 'social' | 'video' | 'audio' | 'search' | 'image' | 'ai' | 'file' | 'anime' | 'games' | 'utility' | 'whatsapp' | 'other';
type ScraperRisk = 'low' | 'moderate' | 'high' | 'unreviewed';
interface ScraperDescriptor {
    id: string;
    category: ScraperCategory;
    description: string;
    risk: ScraperRisk;
    /** False means the descriptor is informational and has no bundled implementation. */
    available: boolean;
    sourceFile?: string;
    requires?: string[];
    notes?: string;
}
interface ScraperContext {
    signal: AbortSignal;
    requestId: string;
    startedAt: number;
    /** Emit small, non-sensitive lifecycle events for logs/metrics. */
    emit(event: ScraperLifecycleEvent): void;
}
interface ScraperLifecycleEvent {
    type: 'start' | 'success' | 'error' | 'cancelled';
    providerId: string;
    requestId: string;
    elapsedMs?: number;
    errorCode?: string;
}
type ScraperPlugin<TInput = unknown, TOutput = unknown> = {
    descriptor: ScraperDescriptor;
    run(input: TInput, context: ScraperContext): Promise<TOutput> | TOutput;
};
interface ScraperHubOptions {
    /** Maximum concurrent plugin calls across one hub instance. Default: 4. */
    concurrency?: number;
    /** Per-plugin timeout in milliseconds. Default: 15 seconds. */
    timeoutMs?: number;
    /** Completed-value cache lifetime. Zero disables the cache. Default: 0. */
    cacheTtlMs?: number;
    /** Upper bound for cached entries. Default: 128. */
    cacheMaxEntries?: number;
    /** Optional event sink; do not log inputs or credentials here. */
    onEvent?: (event: ScraperLifecycleEvent) => void;
}
interface ScraperRunOptions {
    signal?: AbortSignal;
    /** Use only for deterministic, non-sensitive inputs. */
    cacheKey?: string;
}
type ScraperOutcome<T = unknown> = {
    ok: true;
    providerId: string;
    requestId: string;
    value: T;
    elapsedMs: number;
    cached: boolean;
} | {
    ok: false;
    providerId: string;
    requestId: string;
    error: ScraperHubError;
    elapsedMs: number;
};
declare class ScraperHubError extends Error {
    readonly code: 'UNKNOWN_PROVIDER' | 'UNAVAILABLE' | 'TIMEOUT' | 'ABORTED' | 'PROVIDER_ERROR' | 'DUPLICATE_PROVIDER';
    readonly providerId?: string;
    readonly cause?: unknown;
    constructor(code: ScraperHubError['code'], message: string, options?: {
        providerId?: string;
        cause?: unknown;
    });
}
/**
 * Create an isolated registry for optional scrapers. Each instance has its own
 * plugins, semaphore, cache, and abort behavior; no process-global state leaks.
 */
declare function createScraperHub(options?: ScraperHubOptions): {
    register: (plugin: ScraperPlugin<any, any>) => () => void;
    list: () => {
        id: string;
        category: ScraperCategory;
        description: string;
        risk: ScraperRisk;
        /** False means the descriptor is informational and has no bundled implementation. */
        available: boolean;
        sourceFile?: string;
        requires?: string[];
        notes?: string;
    }[];
    run: <T = unknown>(providerId: string, input: unknown, runOptions?: ScraperRunOptions) => Promise<ScraperOutcome<T>>;
    runMany: (calls: Array<{
        providerId: string;
        input: unknown;
        options?: ScraperRunOptions;
    }>, batchOptions?: {
        signal?: AbortSignal;
    }) => Promise<Array<ScraperOutcome>>;
    clearCache: () => void;
    readonly size: number;
};

/** Create a hub preloaded with WaPlus public-metadata scrapers and the supplied integration catalog. */
declare function createWaPlusScraperHub(options?: ScraperHubOptions): {
    register: (plugin: ScraperPlugin<any, any>) => () => void;
    list: () => {
        id: string;
        category: ScraperCategory;
        description: string;
        risk: ScraperRisk;
        available: boolean;
        sourceFile?: string;
        requires?: string[];
        notes?: string;
    }[];
    run: <T = unknown>(providerId: string, input: unknown, runOptions?: ScraperRunOptions) => Promise<ScraperOutcome<T>>;
    runMany: (calls: Array<{
        providerId: string;
        input: unknown;
        options?: ScraperRunOptions;
    }>, batchOptions?: {
        signal?: AbortSignal;
    }) => Promise<Array<ScraperOutcome>>;
    clearCache: () => void;
    readonly size: number;
};

declare const suppliedScraperCatalog: readonly ScraperDescriptor[];
/** Stable WaPlus scraper helpers available in the package without extra modules. */
declare const builtInScraperCatalog: readonly ScraperDescriptor[];

/**
 * waplus — Cache 0.2.0
 * Minimal TTL LRU cache for scrapers, API results, group metadata…
 */
interface CacheOptions {
    maxSize?: number;
    ttlMs?: number;
}
declare class LruCache<T = unknown> {
    private readonly map;
    private readonly maxSize;
    private readonly ttlMs;
    constructor(options?: CacheOptions);
    get(key: string): T | undefined;
    set(key: string, value: T): void;
    has(key: string): boolean;
    clear(): void;
    get size(): number;
    /** Get cached value or compute + store it. */
    getOrFetch(key: string, fn: () => Promise<T>): Promise<T>;
}

/**
 * waplus — Logger 0.2.0
 * Tiny pretty logger (no pino/winston needed).
 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent';
interface Logger {
    debug: (...a: unknown[]) => void;
    info: (...a: unknown[]) => void;
    warn: (...a: unknown[]) => void;
    error: (...a: unknown[]) => void;
    child: (prefix: string) => Logger;
}
declare function createLogger(level?: LogLevel, prefix?: string): Logger;

/** Typed event bus for composing message, delivery, and lifecycle features. */
type EventMap = object;
type Listener<T> = (payload: T) => void | Promise<void>;
declare class TypedEventBus<Events extends object> {
    private readonly listeners;
    on<K extends keyof Events>(event: K, listener: Listener<Events[K]>): () => void;
    off<K extends keyof Events>(event: K, listener: Listener<Events[K]>): void;
    emit<K extends keyof Events>(event: K, payload: Events[K]): Promise<void>;
    clear(): void;
}

/** Small concurrency-limited queue for safe outbound message delivery. */
interface QueueOptions {
    concurrency?: number;
    intervalMs?: number;
}
declare class DeliveryQueue {
    private readonly pending;
    private active;
    private lastStarted;
    private readonly concurrency;
    private readonly intervalMs;
    private draining;
    constructor(options?: QueueOptions);
    add<T>(run: () => Promise<T>): Promise<T>;
    get size(): number;
    get running(): number;
    private drain;
}

/**
 * waplus — Connection helpers
 * Small quality-of-life improvements around Baileys socket setup.
 */

/**
 * Check if a disconnect should trigger a reconnect.
 */
declare function shouldReconnect(lastDisconnect: ConnectionState['lastDisconnect']): boolean;
/**
 * Get a human-readable reason for a disconnect.
 */
declare function getDisconnectReason(lastDisconnect: ConnectionState['lastDisconnect']): string;
/**
 * Simple helper to wait until the socket is open.
 */
declare function waitForOpen(sock: WASocket, timeoutMs?: number): Promise<void>;
/**
 * Filter only new meaningful messages (ignores status, protocol, empty, etc.)
 */
declare function isMeaningfulMessage(msg: WAMessage): boolean;

/**
 * waplus — General utilities 0.2.0
 */
declare function formatNaira(amount: number | string, options?: {
    decimals?: number;
    symbol?: boolean;
}): string;
declare function formatUSD(amount: number | string, options?: {
    decimals?: number;
}): string;
declare function pick<T>(arr: T[]): T;
declare function shuffle<T>(arr: T[]): T[];
declare function chunk<T>(arr: T[], size: number): T[][];
declare function retry<T>(fn: () => Promise<T>, options?: {
    retries?: number;
    delayMs?: number;
    factor?: number;
}): Promise<T>;
declare function clamp(value: number, min: number, max: number): number;
declare function uid(length?: number): string;
declare function truncate(text: string, maxLength: number): string;
/** "2m ago", "3h ago"… for last-seen / message timestamps. */
declare function timeAgo(date: Date | number): string;
/** Format date for bot messages (defaults to en-GB day Mon year). */
declare function formatDate(date?: Date | number, locale?: string, opts?: Intl.DateTimeFormatOptions): string;
/** Parse "10s" | "5m" | "2h" | "1d" into milliseconds. */
declare function parseDuration(input: string): number;
/** Format ms as "1h 2m 3s". */
declare function formatDuration(ms: number): string;
/** Capitalize first letter. */
declare function capitalize(text: string): string;
/** Hash a string to a stable unsigned int (for sharding / colors). */
declare function hashString(text: string): number;

/**
 * waplus — Multi-provider Baileys compatibility layer (0.31.0)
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
type SocketProviderId = 'whiskeysockets' | 'musteqeem' | 'plogme' | 'xadon' | 'unknown' | 'custom';
/** npm package names tried (in order) by resolveBaileysImport(). */
declare const SUPPORTED_SOCKET_PACKAGES: readonly ["@whiskeysockets/baileys", "@musteqeem/baileys", "plogme-baileys", "plogme", "@xadon/baileys", "xadon-baileys", "baileys"];
type SocketPackageName = (typeof SUPPORTED_SOCKET_PACKAGES)[number];
/** Minimal structural socket surface waplus needs. Any fork qualifies. */
interface AnySock$4 {
    ev?: any;
    user?: any;
    sendMessage?: (...args: any[]) => Promise<any>;
    [key: string]: any;
}
interface DetectedProvider {
    /** Normalised provider id. */
    id: SocketProviderId;
    /** Best-effort version string when exposed by the socket/package. */
    version?: string;
    /** Raw hint the detection was based on (socket field or package name). */
    hint?: string;
}
/**
 * Detect which Baileys fork a live socket came from.
 * Never throws — returns `{ id: 'unknown' }` when nothing matches.
 */
declare function detectSocketProvider(sock: AnySock$4 | null | undefined): DetectedProvider;
/**
 * True when the value looks like a usable Baileys-compatible socket,
 * regardless of fork.
 */
declare function isCompatibleSocket(sock: any): sock is AnySock$4;
/** Throw a helpful error when a socket is not Baileys-compatible. */
declare function assertCompatibleSocket(sock: any, label?: string): asserts sock is AnySock$4;
/** Result of resolveBaileysImport(). */
interface ResolvedBaileys {
    packageName: string;
    module: any;
    makeWASocket: any;
    useMultiFileAuthState?: any;
    DisconnectReason?: any;
}
/**
 * Dynamically import the first available Baileys fork.
 * Pass `preferred` to control priority, e.g.
 * `resolveBaileysImport(['@musteqeem/baileys', '@whiskeysockets/baileys'])`.
 *
 * Uses `createRequire`-free dynamic import so it works from ESM and CJS.
 * Never installs anything — it only imports what is already installed.
 */
declare function resolveBaileysImport(preferred?: string[]): Promise<ResolvedBaileys>;
/**
 * Capability probe — Baileys forks rename a few methods
 * (notably newsletter/channel APIs). Probe once, branch cleanly.
 */
interface SocketCapabilities {
    provider: DetectedProvider;
    hasSendMessage: boolean;
    hasGroupMetadata: boolean;
    hasNewsletterFollow: boolean;
    hasNewsletterUnfollow: boolean;
    hasFetchNewsletterMeta: boolean;
    hasPairingCodeRequest: boolean;
    hasSendPresenceUpdate: boolean;
    hasChatModify: boolean;
    hasUpdateProfile: boolean;
}
/** Probe a socket for fork-renamed methods. Never throws. */
declare function probeSocketCapabilities(sock: AnySock$4): SocketCapabilities;
/** Call the first existing method from a list of fork aliases. */
declare function callForkAlias(sock: AnySock$4, aliases: string[], ...args: any[]): Promise<any>;
/** Version-tolerant newsletter follow across all supported forks. */
declare function universalFollowNewsletter(sock: AnySock$4, jid: string): Promise<any>;
/** Version-tolerant newsletter unfollow across all supported forks. */
declare function universalUnfollowNewsletter(sock: AnySock$4, jid: string): Promise<any>;
/** Version-tolerant pairing-code request across all supported forks. */
declare function universalRequestPairingCode(sock: AnySock$4, phoneNumber: string): Promise<string>;

/**
 * waplus — Premium toolkit (0.31.0)
 * ─────────────────────────────────────────────────────────────
 * Everything Baileys leaves to you, in one typed layer:
 * anti-delete, anti-view-once guard, anti-link / anti-spam, welcome &
 * goodbye, auto-read + auto-react, ephemeral helpers, scheduler,
 * paced bulk sender, lightweight chatbot router, and poll tallying.
 *
 * All functions accept `AnySock` (structural `any`) so they work with
 * @whiskeysockets/baileys, @musteqeem/baileys, plogme and xadon forks.
 */
type AnySock$3 = any;
interface AntiDeleteOptions {
    /** Where to resend the deleted message. Defaults to the same chat. */
    forwardTo?: string;
    /** Prefix shown above the recovered text. */
    header?: string;
    /** When false, media captions are still recovered as text. Default true. */
    includeText?: boolean;
}
/** Build a human-readable recovery notice for a deleted message. */
declare function buildAntiDeleteNotice(sender: string, deletedText: string, opts?: AntiDeleteOptions): string;
/**
 * Watch protocolMessage REVOKE events and resend recovered text.
 * Returns an unsubscribe function. Pair with MessageStore for lookups.
 */
declare function watchAntiDelete(sock: AnySock$3, opts: AntiDeleteOptions & {
    lookup: (chatJid: string, messageId: string) => string | undefined | null;
    onRecovered?: (info: {
        chatJid: string;
        sender: string;
        text: string;
    }) => void;
}): () => void;
interface ViewOnceReport {
    isViewOnce: boolean;
    type?: string;
    hasMedia: boolean;
}
/** Detect view-once wrappers (image/video/audio) without downloading. */
declare function inspectViewOnce(msg: any): ViewOnceReport;
/** One-line notice bots can send when someone posts a view-once message. */
declare function viewOnceNotice(sender: string): string;
interface AntiLinkOptions {
    /** Extra domains to always allow. */
    allowlist?: (string | RegExp)[];
    /** Action: 'warn' | 'delete' | 'kick'. Default 'warn'. */
    action?: 'warn' | 'delete' | 'kick';
    /** Skip admins when true (recommended). Default true. */
    skipAdmins?: boolean;
    /** Custom warning text. `{sender}` and `{link}` are interpolated. */
    warnText?: string;
}
/** Extract suspicious links from free text. */
declare function extractSuspiciousLinks(text: string): string[];
/** True when text contains a non-allowlisted link. */
declare function isForbiddenLink(text: string, opts?: AntiLinkOptions): boolean;
/** Build the warning text for an anti-link hit. */
declare function antiLinkWarning(sender: string, link: string, opts?: AntiLinkOptions): string;
interface GroupGreetingOptions {
    /** Welcome template. Supports {user} {group} {count} {desc}. */
    welcome?: string;
    /** Goodbye template. Supports {user} {group} {count}. */
    goodbye?: string;
    /** Extra mentions appended automatically. */
    mentions?: string[];
}
declare function renderGreeting(template: string, vars: {
    user?: string;
    group?: string;
    count?: number;
    desc?: string;
}): string;
/**
 * Attach welcome/goodbye automation. Returns unsubscribe.
 * Works with every fork's `group-participants.update` event.
 */
declare function watchGroupGreetings(sock: AnySock$3, opts?: GroupGreetingOptions & {
    fetchGroupMeta?: (jid: string) => Promise<{
        subject?: string;
        desc?: string;
        size?: number;
    }>;
}): () => void;
interface AutoReadOptions {
    /** Only auto-read these chats (JIDs). Default: all. */
    allowChats?: string[];
    /** Skip status broadcast. Default true. */
    skipStatus?: boolean;
}
/** Attach blue-tick auto-read. Returns unsubscribe. */
declare function watchAutoRead(sock: AnySock$3, opts?: AutoReadOptions): () => void;
/** React to every incoming message with an emoji (fun / premium touch). */
declare function watchAutoReact(sock: AnySock$3, emoji?: string, filter?: (msg: any) => boolean): () => void;
type EphemeralDuration = '24h' | '7d' | '90d' | 'off';
/** Enable/disable disappearing messages for a chat (fork-tolerant). */
declare function setDisappearingMessages(sock: AnySock$3, chatJid: string, duration: EphemeralDuration): Promise<void>;
/** Wrap content so the message itself is ephemeral (per-message). */
declare function asEphemeral<T extends object>(content: T, seconds?: number): {
    ephemeralMessage: {
        message: T;
        ephemeralExpiration: number;
    };
};
interface ScheduledJob {
    id: string;
    at: number;
    chatJid: string;
    text: string;
    mentions?: string[];
    timer: NodeJS.Timeout;
    run: () => Promise<void>;
    cancel: () => void;
}
/** In-process message scheduler with cancel support. */
declare function createScheduler(sock: AnySock$3): {
    jobs: Map<string, ScheduledJob>;
    /** Send `text` to `chatJid` after `delayMs`. Returns job id. */
    schedule(chatJid: string, text: string, delayMs: number, extra?: {
        mentions?: string[];
    }): string;
    /** Schedule a daily reminder at a given hour/minute (local time). */
    scheduleDaily(chatJid: string, text: string, hour: number, minute?: number, extra?: {
        mentions?: string[];
    }): string;
    cancel(id: string): boolean;
    cancelAll(): number;
    pending(): Array<Pick<ScheduledJob, "id" | "at" | "chatJid" | "text">>;
};
type Scheduler = ReturnType<typeof createScheduler>;
interface BulkSendOptions {
    /** Delay between sends. Default 1200ms. */
    delayMs?: number;
    /** Jitter added to each delay. Default 400ms. */
    jitterMs?: number;
    /** Called after each send. */
    onProgress?: (info: {
        index: number;
        total: number;
        jid: string;
        ok: boolean;
        error?: unknown;
    }) => void;
    /** AbortSignal to cancel mid-run. */
    signal?: AbortSignal;
    /** Optional per-recipient text builder. */
    buildText?: (jid: string, index: number) => string;
}
interface BulkSendResult {
    total: number;
    sent: number;
    failed: number;
    failures: Array<{
        jid: string;
        error: unknown;
    }>;
}
/** Broadcast with human pacing, jitter, progress and cancellation. */
declare function bulkSend(sock: AnySock$3, jids: string[], text: string, opts?: BulkSendOptions): Promise<BulkSendResult>;
interface ChatBotRule {
    /** Match on lowercased text (string contains, RegExp test, or 'any'). */
    match: string | RegExp | 'any';
    /** Reply text or builder. */
    reply: string | ((msg: any, text: string) => string | Promise<string>);
    /** Probability 0–1 (for playful bots). Default 1. */
    chance?: number;
    /** Only respond in these chats. */
    onlyChats?: string[];
    /** Ignore group chats when true. */
    skipGroups?: boolean;
}
/** Create a tiny zero-dependency auto-reply engine (exclusive to waplus). */
declare function createChatBot(sock: AnySock$3, rules?: ChatBotRule[]): {
    add(rule: ChatBotRule): void;
    remove(index: number): void;
    rules(): ChatBotRule[];
    stop(): void;
};
interface PollTally {
    pollId: string;
    question: string;
    options: Array<{
        name: string;
        votes: number;
        voters: string[];
    }>;
    totalVotes: number;
}
/** Aggregate poll-update messages into a tally (exclusive helper). */
declare function tallyPollUpdates(pollCreation: any, updates: any[]): PollTally;
/** Pretty-print a poll tally for WhatsApp. */
declare function formatPollTally(tally: PollTally): string;

/**
 * waplus — Calls, profile, chat-ops, vault, webhooks, health & smart layers (0.31.0)
 * Fork-agnostic (`AnySock = any`) premium + exclusive features Baileys lacks.
 */
type AnySock$2 = any;
type CallEvent = 'offer' | 'accept' | 'reject' | 'timeout' | 'terminate' | string;
interface IncomingCall {
    id: string;
    from: string;
    isVideo: boolean;
    isGroup: boolean;
    timestamp: number;
    raw: any;
}
declare function parseCallEvent(node: any): IncomingCall | null;
interface CallGuardOptions {
    /** Auto-reject incoming voice/video calls. Default true. */
    autoReject?: boolean;
    /** Text sent to the caller after rejection. */
    rejectText?: string;
    /** Called for every parsed call event. */
    onCall?: (call: IncomingCall, event: CallEvent) => void;
}
/** Watch call events; optionally auto-reject + reply (premium anti-disturb). */
declare function watchCalls(sock: AnySock$2, opts?: CallGuardOptions): () => void;
interface ProfileInfo {
    jid: string;
    name?: string;
    status?: string;
    pictureUrl?: string | null;
}
/** Fetch display name + status + avatar in one call (best-effort per fork). */
declare function fetchProfile(sock: AnySock$2, jid: string): Promise<ProfileInfo>;
/** Set bot display name (fork-tolerant). */
declare function setProfileName(sock: AnySock$2, name: string): Promise<void>;
/** Set bot bio/status text (fork-tolerant). */
declare function setBio(sock: AnySock$2, status: string): Promise<void>;
declare function archiveChat(sock: AnySock$2, jid: string, archive?: boolean): Promise<void>;
declare function muteChat(sock: AnySock$2, jid: string, muteMs?: number): Promise<void>;
declare function unmuteChat(sock: AnySock$2, jid: string): Promise<void>;
declare function pinChat(sock: AnySock$2, jid: string, pin?: boolean): Promise<void>;
/** Mark a chat unread (supported on most forks; noop-safe). */
declare function markChatUnread(sock: AnySock$2, jid: string): Promise<boolean>;
/** Fetch avatar URL with safe null fallback. */
declare function getAvatarUrl(sock: AnySock$2, jid: string): Promise<string | null>;
/** Presence helper: online / offline / typing / paused (fork-safe). */
declare function setPresence(sock: AnySock$2, jid: string, presence?: 'available' | 'unavailable' | 'composing' | 'recording' | 'paused'): Promise<void>;
interface VaultBackupResult {
    file: string;
    files: number;
    bytes: number;
}
/**
 * Encrypt every file in an auth dir into a single `.wavault` bundle.
 * Exclusive to waplus — Baileys has no encrypted backup story.
 */
declare function backupAuthEncrypted(authDir: string, outFile: string, password: string): Promise<VaultBackupResult>;
/** Restore a `.wavault` bundle into an auth dir. */
declare function restoreAuthEncrypted(vaultFile: string, authDir: string, password: string): Promise<number>;
interface WebhookOptions {
    url: string;
    /** Bearer token or custom header value. */
    secret?: string;
    /** Extra headers. */
    headers?: Record<string, string>;
    timeoutMs?: number;
    /** Events to forward. Default: messages + connection + calls. */
    events?: Array<'messages' | 'connection' | 'calls' | 'groups'>;
    /** Redact message text when true (metadata only). Default false. */
    redactText?: boolean;
}
/** Forward selected socket events to an HTTP webhook. Returns unsubscribe. */
declare function attachWebhook(sock: AnySock$2, opts: WebhookOptions): () => void;
interface HealthOptions {
    /** Max reconnect attempts. Default Infinity. */
    maxAttempts?: number;
    /** Base delay ms for exponential backoff. Default 2000. */
    baseDelayMs?: number;
    /** Cap for backoff. Default 60000. */
    maxDelayMs?: number;
    /** Called on each state change. */
    onState?: (state: {
        connection?: string;
        attempt: number;
        uptimeMs: number;
    }) => void;
}
interface HealthMonitor {
    attempts: number;
    startedAt: number;
    uptimeMs(): number;
    shouldReconnectAfter(code?: number): boolean;
    nextDelayMs(): number;
    stop(): void;
}
/**
 * Track connection health with exponential-backoff guidance.
 * Baileys only emits raw updates — this turns them into ops policy.
 */
declare function createHealthMonitor(sock: AnySock$2, opts?: HealthOptions): HealthMonitor;
interface AIBridgeOptions {
    /** Your model/backend call. Receives user text, returns reply text. */
    generate: (prompt: string, ctx: {
        chatJid: string;
        sender: string;
    }) => Promise<string>;
    /** Trigger prefix, e.g. ".ai". Default: respond to all DMs only. */
    prefix?: string;
    /** Reply in groups when true. Default false (DMs only, anti-spam). */
    allowGroups?: boolean;
    /** Max prompt chars. Default 2000. */
    maxPromptChars?: number;
    /** Fallback when generation fails. */
    fallback?: string;
}
/**
 * Exclusive waplus AI bridge — Baileys has no assistant story.
 * Bring ANY backend (OpenAI/Gemini/local); waplus handles routing.
 */
declare function attachAIBridge(sock: AnySock$2, opts: AIBridgeOptions): () => void;
interface TranslateOptions {
    /** Backend translator: text + target lang → translated text. */
    translate: (text: string, targetLang: string) => Promise<string>;
    /** Command prefix. Default '!tr'. Usage: `!tr es hello world`. */
    prefix?: string;
}
/** Exclusive `!tr <lang> <text>` translator command (bring your API). */
declare function attachTranslator(sock: AnySock$2, opts: TranslateOptions): () => void;
/** Format a pairing code like `ABCD-1234` (tolerant of raw input). */
declare function prettyPairingCode(code: string): string;
/** Render a terminal-friendly login hint (works for QR + pairing flows). */
declare function loginHint(mode: 'qr' | 'pairing', extra?: string): string;

/**
 * waplus — Premium animations (0.32.0) · 10+ WhatsApp text animations
 * ─────────────────────────────────────────────────────────────
 * Each animation = pure frame generator (testable, no socket) +
 * a one-line player that sends one message and edits it in place.
 *
 * All players accept AnySock so they work on every supported fork.
 */
type AnySock$1 = any;
interface PlayOptions {
    /** ms between frames. Default 450. */
    intervalMs?: number;
    /** Mentions attached to the first send. */
    mentions?: string[];
    /** Quote the trigger message on the first send. */
    quoted?: any;
    /** AbortSignal to stop early. */
    signal?: AbortSignal;
    /** Repeat the sequence this many times. Default 1. */
    loops?: number;
}
declare function loadingBarFrames(width?: number): string[];
declare function typingDotsFrames(text?: string, cycles?: number): string[];
declare function rocketFrames(): string[];
declare function diceFrames(final?: string): string[];
declare function spinnerFrames(label?: string, cycles?: number): string[];
declare function waveFrames(width?: number, steps?: number): string[];
declare function matrixFrames(rows?: number): string[];
declare function countdownFrames(from?: number): string[];
declare function heartFrames(beats?: number): string[];
declare function fireworksFrames(): string[];
declare function coinFlipFrames(): string[];
declare function slotsFrames(): string[];
declare const ANIMATIONS: {
    readonly loading: typeof loadingBarFrames;
    readonly typing: typeof typingDotsFrames;
    readonly rocket: typeof rocketFrames;
    readonly dice: typeof diceFrames;
    readonly spinner: typeof spinnerFrames;
    readonly wave: typeof waveFrames;
    readonly matrix: typeof matrixFrames;
    readonly countdown: typeof countdownFrames;
    readonly heart: typeof heartFrames;
    readonly fireworks: typeof fireworksFrames;
    readonly coin: typeof coinFlipFrames;
    readonly slots: typeof slotsFrames;
};
type AnimationName = keyof typeof ANIMATIONS;
/**
 * Core player: send once, then edit the same message per frame.
 * Falls back to re-sending if the fork rejects edits.
 */
declare function playAnimation(sock: AnySock$1, chatJid: string, frames: string[], opts?: PlayOptions): Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
/** Play a named animation with default frames. */
declare function playNamed(sock: AnySock$1, chatJid: string, name: AnimationName, opts?: PlayOptions): Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animLoading: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animTyping: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animRocket: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animDice: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animSpinner: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animWave: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animMatrix: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animCountdown: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animHeart: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;
declare const animFireworks: (s: AnySock$1, j: string, o?: PlayOptions) => Promise<{
    messageId?: string;
    framesPlayed: number;
    stopped: boolean;
}>;

declare function rollDice(sides?: number): number;
declare function flipCoin(): 'Heads' | 'Tails';
type RpsChoice = 'rock' | 'paper' | 'scissors';
declare function playRps(player: RpsChoice): {
    bot: RpsChoice;
    result: 'win' | 'lose' | 'draw';
};
declare function rpsMessage(player: RpsChoice): string;
interface TriviaQuestion {
    q: string;
    options: string[];
    answer: number;
}
declare function randomTrivia(): TriviaQuestion;
declare function formatTrivia(t: TriviaQuestion): string;
declare function checkTriviaAnswer(t: TriviaQuestion, reply: string): boolean;
interface GuessGame {
    target: number;
    attempts: number;
    min: number;
    max: number;
}
declare function startGuessGame(min?: number, max?: number): GuessGame;
declare function guessNumber(game: GuessGame, n: number): {
    hint: 'higher' | 'lower' | 'correct';
    attempts: number;
};
/** Per-chat leaderboard (in-memory). */
declare function createLeaderboard(): {
    add(userJid: string, points?: number): number;
    top(limit?: number): Array<{
        jid: string;
        points: number;
    }>;
    formatTop(limit?: number): string;
    reset(): void;
};
declare function randomQuote(): string;
declare function randomJoke(): string;
declare function randomFact(): string;
declare function eightBall(question: string): string;
interface AutoModOptions {
    bannedWords?: string[];
    maxCapsRatio?: number;
    minLengthForCaps?: number;
    floodWindowMs?: number;
    floodMax?: number;
    warnLimit?: number;
}
interface AutoModVerdict {
    hit: boolean;
    reasons: Array<'banned-word' | 'caps' | 'flood'>;
    matched?: string;
}
declare function checkMessage(text: string, sender: string, opts?: AutoModOptions): AutoModVerdict;
declare function addWarning(sender: string, limit?: number): {
    warnings: number;
    exceeded: boolean;
};
declare function resetWarnings(sender?: string): void;
declare function automodNotice(sender: string, verdict: AutoModVerdict): string;

/**
 * waplus — Use waplus as an API (0.32.0)
 * ─────────────────────────────────────────────────────────────
 * Turn any connected socket into an HTTP API with ZERO dependencies.
 *
 * Two flavours:
 *  1. `createWaPlusServer(sock)` — tiny node:http REST server. Perfect for
 *     PHP/Python/Go frontends, cron jobs, dashboards, no-code tools.
 *  2. `buildRouteTable(sock)` — framework-agnostic handler map you can mount
 *     inside Express / Fastify / Hono / Elysia yourself.
 *
 * Endpoints (JSON in, JSON out):
 *   GET  /health            → { ok, uptimeMs, bot }
 *   POST /send              → { to, text, mentions? }
 *   POST /image             → { to, url, caption? }
 *   POST /react             → { chat, messageId, emoji }
 *   POST /group/kick        → { group, members[] }
 *   POST /group/invite      → { group }
 *   POST /status            → { text }
 *   POST /broadcast         → { to[], text, delayMs? }
 *
 * Auth: pass `token` — clients must send `Authorization: Bearer <token>`.
 */

type AnySock = any;
interface ApiServerOptions {
    port?: number;
    host?: string;
    token?: string;
    onLog?: (line: string) => void;
}
interface RouteContext {
    body: any;
    sock: AnySock;
}
type Handler = (ctx: RouteContext) => Promise<{
    status?: number;
    data: any;
}>;
/** Framework-agnostic route table — mount anywhere. */
declare function buildRouteTable(sock: AnySock): Record<string, Handler>;
/**
 * Start the zero-dependency HTTP API around a live socket.
 * Returns `{ url, close }`.
 */
declare function createWaPlusServer(sock: AnySock, opts?: ApiServerOptions): Promise<{
    url: string;
    server: Server;
    close: () => Promise<void>;
}>;

export { type AIBridgeOptions, ANIMATIONS, type AnimationName, type AntiDeleteOptions, type AntiLinkOptions, type AnySock$4 as AnySocket, type ApiClientOptions, ApiError, type ApiRequestOptions, type ApiServerOptions, type Article, type AutoModOptions, type AutoModVerdict, type AutoReadOptions, type BulkSendOptions, type BulkSendResult, type CacheOptions, type CallEvent, type CallGuardOptions, type ChatBotRule, type CommandHandler, type CommandMeta, type CommandOptions, DeliveryQueue, type DetectedProvider, type DownloadOptions, type DownloadResult, type EphemeralDuration, type EventMap, type GitHubRepo, type GitHubUser, type GroupGreetingOptions, type GuardResult, type GuessGame, type HealthMonitor, type HealthOptions, type HumanOptions, type IncomingCall, Jid, type Jid$1 as JidType, type LinkPreview, type LogLevel, type Logger, LruCache, type MessageContext, type MessageMiddleware, MessageStore, type NormalizedPhone, type NpmMeta, type ParsedCommand, type PhoneNumber, type PlayOptions, type PollOptions, type PollTally, type ProfileInfo, type QueueOptions, type ReplyOptions, type ResolvedBaileys, type RouteContext, type RpsChoice, STATUS_JID, SUPPORTED_SOCKET_PACKAGES, type ScheduledJob, type Scheduler, type ScrapeOptions, type ScraperCategory, type ScraperContext, type ScraperDescriptor, ScraperHubError, type ScraperHubOptions, type ScraperLifecycleEvent, type ScraperOutcome, type ScraperPlugin, type ScraperRisk, type ScraperRunOptions, type SendOptions, type SocialPost, type SocketCapabilities, type SocketPackageName, type SocketProviderId, type StickerMeta, type StickerOptions, type StoreOptions, type TikTokMeta, type TranslateOptions, type TriviaQuestion, TypedEventBus, type VaultBackupResult, type ViewOnceReport, type WebhookOptions, type YouTubeMeta, addMembers, addWarning, animCountdown, animDice, animFireworks, animHeart, animLoading, animMatrix, animRocket, animSpinner, animTyping, animWave, antiLinkWarning, approveJoinRequest, archiveChat, asEphemeral, asMiddleware, assertCompatibleSocket, attachAIBridge, attachTranslator, attachWebhook, automodNotice, backupAuthDir, backupAuthEncrypted, blockUser, bold, broadcast, buildAntiDeleteNotice, buildRouteTable, buildVCard, builtInScraperCatalog, bulkSend, bulletList, callForkAlias, capitalize, card, checkMessage, checkOnWhatsApp, checkTriviaAnswer, chunk, clamp, cleanPhone, codeBlock, coinFlipFrames, composeGuards, cooldown, countdownFrames, createApiClient, createChatBot, createHealthMonitor, createLeaderboard, createLogger, createPipeline, createRateLimiter, createRouter, createScheduler, createScraperHub, createWaPlusScraperHub, createWaPlusServer, deleteMessage, demoteAdmins, detectPlatform, detectSocketProvider, diceFrames, divider, downloadContent, downloadMedia, downloadToFile, downloadUrl, downloadUrlToFile, editMessage, eightBall, ensureAuthDir, escape, excerpt, extensionFromContentType, extractSuspiciousLinks, extractUrls, fetchMediaBuffer, fetchNewsletterMeta, fetchProfile, fireworksFrames, flipCoin, followNewsletter, formatDate, formatDuration, formatNaira, formatPairingCode, formatPhone, formatPollTally, formatTrivia, formatUSD, forward, forwardMany, getAvatarUrl, getBlocklist, getBotJid, getBotNumber, getCaption, getChatJid, getDisconnectReason, getDisplayName, getExtension, getGroupAdmins, getGroupMeta, getInviteCode, getInviteLink, getJoinRequests, getMediaSize, getMentions, getMessageType, getMimetype, getParticipantCount, getQuoted, getQuotedText, getSender, getText, goOffline, goOnline, groupInfoCard, groupOnly, guessNumber, hasMedia, hashString, header, heartFrames, humanDelay, humanRead, humanReply, inspectViewOnce, isAudio, isBotAdmin, isBotMentioned, isCompatibleSocket, isDocument, isForbiddenLink, isGroupAdmin, isGroupJid, isGroupMessage, isImage, isMeaningfulMessage, isNewsletterJid, isPoll, isReplyTo, isSameUser, isSenderAdmin, isStatusJid, isStatusMessage, isSticker, isUserJid, isVideo, isViewOnce, italic, jidToNumber, jitter, joinWithInvite, kickMembers, leaveGroup, loadingBarFrames, loginHint, markChatUnread, markRead, matrixFrames, mention, mentionAll, mentionTag, menu, minArgs, mono, muteChat, muteNewsletter, normalizePhone, numberedList, ownerOnly, parseCallEvent, parseCommand, parseDuration, pick, pinChat, pinMessage, playAnimation, playNamed, playRps, prettyPairingCode, previewCard, printQrHint, privateOnly, probeSocketCapabilities, progressBar, promoteAdmins, quote, randomFact, randomInt, randomJoke, randomQuote, randomTrivia, react, renderGreeting, reply, replyPoll, replySticker, request, requestPairingCode, resetWarnings, resolveBaileysImport, resolveShortUrl, restoreAuthEncrypted, retry, revokeInvite, rocketFrames, rollDice, rpsMessage, scrapeArticle, scrapeGitHubRepo, scrapeGitHubUser, scrapeImages, scrapeJson, scrapeLinks, scrapeMetaTags, scrapeNpm, scrapeOpenGraph, scrapePreviewCard, scrapeSocialPost, scrapeTikTok, scrapeYouTube, send, sendAudio, sendContact, sendContacts, sendDocument, sendImage, sendLiveLocation, sendLocation, sendPoll, sendStatusImage, sendStatusText, sendStatusVideo, sendSticker, sendStickerFromUrl, sendToChannel, sendVideo, sendVoiceNote, setBio, setDisappearingMessages, setPresence, setProfileName, shouldReconnect, shuffle, simulateRecording, simulateTyping, sleep, slotsFrames, smallCaps, spinnerFrames, starMessage, startGuessGame, stickerAttribution, strike, suppliedScraperCatalog, table, tallyPollUpdates, timeAgo, toGroupJid, toMentions, toUserJid, truncate, typingDotsFrames, typingDurationFor, uid, unblockUser, unfollowNewsletter, universalFollowNewsletter, universalRequestPairingCode, universalUnfollowNewsletter, unmuteChat, unmuteNewsletter, unreact, updateDescription, updateGroupSetting, updateSubject, validateScrapeUrl, validateStickerBuffer, viewOnceNotice, waitForOpen, watchAntiDelete, watchAutoReact, watchAutoRead, watchCalls, watchGroupGreetings, waveFrames };
