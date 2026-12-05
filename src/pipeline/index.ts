/**
 * waplus — Message pipeline
 * Global middleware chain for all incoming messages (not just commands).
 */

import type { WAMessage } from '@whiskeysockets/baileys'
import { isMeaningfulMessage } from '../connection/index.js'

export type MessageContext = {
  message: WAMessage
  /** Stop further middleware / handlers */
  stop: () => void
  /** Whether stop() was called */
  stopped: boolean
}

export type MessageMiddleware = (
  ctx: MessageContext,
) => void | boolean | Promise<void | boolean>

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
export function createPipeline(options: { skipNonMeaningful?: boolean } = {}) {
  const middlewares: MessageMiddleware[] = []

  return {
    use(mw: MessageMiddleware) {
      middlewares.push(mw)
      return this
    },

    async run(message: WAMessage): Promise<boolean> {
      if (options.skipNonMeaningful !== false && !isMeaningfulMessage(message)) {
        return false
      }

      let stopped = false
      const ctx: MessageContext = {
        message,
        stop: () => {
          stopped = true
        },
        get stopped() {
          return stopped
        },
      }

      for (const mw of middlewares) {
        const result = await mw(ctx)
        if (stopped || result === false) return false
      }

      return true
    },

    get length() {
      return middlewares.length
    },
  }
}
