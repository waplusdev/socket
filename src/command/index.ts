/**
 * waplus — Lightweight but powerful command system
 * Prefixes, aliases, middleware, permissions, help generation.
 */

import type { WAMessage } from '@whiskeysockets/baileys'
import { getText, getSender, isGroupMessage } from '../message/index.js'

export interface ParsedCommand {
  /** Original full text */
  text: string
  /** The command name (without prefix, resolved from alias if any) */
  command: string
  /** Arguments as array of strings */
  args: string[]
  /** Everything after the command as a single string */
  argString: string
  /** The prefix that was used */
  prefix: string
  /** Sender JID */
  sender: string
  /** Whether it came from a group */
  isGroup: boolean
  /** Original message */
  message: WAMessage
}

export type CommandHandler = (ctx: ParsedCommand) => void | Promise<void>

export interface CommandMeta {
  /** Primary command name */
  name: string
  /** Alternative names */
  aliases?: string[]
  /** Short description for help */
  description?: string
  /** Usage example */
  usage?: string
  /** Category for grouping in help */
  category?: string
}

export interface CommandOptions {
  /** Allowed prefixes (default: ['.', '!', '/', '#']) */
  prefixes?: string[]
  /** Case insensitive matching (default: true) */
  caseInsensitive?: boolean
  /** Only allow these senders (JIDs or numbers) */
  allowlist?: string[]
  /** Block these senders */
  blocklist?: string[]
}

interface RegisteredCommand {
  meta: CommandMeta
  handler: CommandHandler
}

/**
 * Parse a message into a command context.
 * Returns null if the message is not a command.
 */
export function parseCommand(
  message: WAMessage,
  options: CommandOptions = {},
): ParsedCommand | null {
  const text = getText(message)
  if (!text) return null

  const prefixes = options.prefixes ?? ['.', '!', '/', '#']
  const prefix = prefixes.find(p => text.startsWith(p))
  if (!prefix) return null

  const withoutPrefix = text.slice(prefix.length).trim()
  if (!withoutPrefix) return null

  const parts = withoutPrefix.split(/\s+/)
  let command = parts.shift() || ''
  if (options.caseInsensitive !== false) {
    command = command.toLowerCase()
  }

  const args = parts
  const argString = parts.join(' ')
  const sender = getSender(message)

  if (options.allowlist?.length) {
    const allowed = options.allowlist.some(a =>
      sender.includes(String(a).replace(/\D/g, '')),
    )
    if (!allowed) return null
  }

  if (options.blocklist?.length) {
    const blocked = options.blocklist.some(b =>
      sender.includes(String(b).replace(/\D/g, '')),
    )
    if (blocked) return null
  }

  return {
    text,
    command,
    args,
    argString,
    prefix,
    sender,
    isGroup: isGroupMessage(message),
    message,
  }
}

/**
 * Create a powerful command router with aliases, middleware, and help.
 */
export function createRouter(options: CommandOptions = {}) {
  const handlers = new Map<string, RegisteredCommand>()
  const aliasMap = new Map<string, string>() // alias -> primary name
  const middlewares: Array<(ctx: ParsedCommand) => boolean | Promise<boolean>> = []

  const normalize = (name: string) =>
    options.caseInsensitive !== false ? name.toLowerCase() : name

  return {
    /**
     * Register a command.
     * Supports string name or full meta object with aliases/description.
     */
    on(
      nameOrMeta: string | CommandMeta,
      handler: CommandHandler,
    ) {
      const meta: CommandMeta =
        typeof nameOrMeta === 'string'
          ? { name: nameOrMeta }
          : nameOrMeta

      const primary = normalize(meta.name)
      handlers.set(primary, { meta: { ...meta, name: primary }, handler })

      // Register aliases
      for (const alias of meta.aliases || []) {
        aliasMap.set(normalize(alias), primary)
      }

      return this
    },

    /**
     * Add middleware that runs before every command.
     * Return false to stop processing.
     */
    use(mw: (ctx: ParsedCommand) => boolean | Promise<boolean>) {
      middlewares.push(mw)
      return this
    },

    /**
     * Try to handle an incoming message.
     * Returns true if a command was handled.
     */
    async handle(message: WAMessage): Promise<boolean> {
      const ctx = parseCommand(message, options)
      if (!ctx) return false

      // Resolve alias → primary command
      const resolved = aliasMap.get(ctx.command) || ctx.command
      ctx.command = resolved

      for (const mw of middlewares) {
        const ok = await mw(ctx)
        if (!ok) return false
      }

      const entry = handlers.get(resolved)
      if (!entry) return false

      await entry.handler(ctx)
      return true
    },

    /**
     * Get all registered primary command names
     */
    get commands(): string[] {
      return Array.from(handlers.keys())
    },

    /**
     * Get full command metadata (for building help menus)
     */
    getCommandsMeta(): CommandMeta[] {
      return Array.from(handlers.values()).map(h => h.meta)
    },

    /**
     * Generate a clean help text for all registered commands.
     */
    help(title = 'Available Commands'): string {
      const metas = this.getCommandsMeta()
      if (metas.length === 0) return `${title}\n\nNo commands registered.`

      const byCategory = new Map<string, CommandMeta[]>()
      for (const meta of metas) {
        const cat = meta.category || 'General'
        const list = byCategory.get(cat) || []
        list.push(meta)
        byCategory.set(cat, list)
      }

      const lines: string[] = [`*${title}*`, '']
      for (const [category, list] of byCategory) {
        lines.push(`*${category}*`)
        for (const cmd of list) {
          const aliases =
            cmd.aliases && cmd.aliases.length > 0
              ? ` (${cmd.aliases.map(a => `.${a}`).join(', ')})`
              : ''
          const desc = cmd.description ? ` — ${cmd.description}` : ''
          const usage = cmd.usage ? `\n  _Usage: ${cmd.usage}_` : ''
          lines.push(`• \`.${cmd.name}\`${aliases}${desc}${usage}`)
        }
        lines.push('')
      }

      return lines.join('\n').trim()
    },
  }
}
