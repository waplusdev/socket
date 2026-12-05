/**
 * waplus — Connection helpers
 * Small quality-of-life improvements around Baileys socket setup.
 */

import type { WASocket, ConnectionState, WAMessage } from '@whiskeysockets/baileys'
import { DisconnectReason } from '@whiskeysockets/baileys'
import type { Boom } from '@hapi/boom'

/**
 * Check if a disconnect should trigger a reconnect.
 */
export function shouldReconnect(lastDisconnect: ConnectionState['lastDisconnect']): boolean {
  const statusCode = (lastDisconnect?.error as Boom)?.output?.statusCode
  return statusCode !== DisconnectReason.loggedOut
}

/**
 * Get a human-readable reason for a disconnect.
 */
export function getDisconnectReason(lastDisconnect: ConnectionState['lastDisconnect']): string {
  const statusCode = (lastDisconnect?.error as Boom)?.output?.statusCode

  const reasons: Record<number, string> = {
    [DisconnectReason.loggedOut]: 'Logged out — scan QR / pair again',
    [DisconnectReason.connectionClosed]: 'Connection closed',
    [DisconnectReason.connectionLost]: 'Connection lost',
    [DisconnectReason.connectionReplaced]: 'Connection replaced (another session took over)',
    [DisconnectReason.badSession]: 'Bad session data',
    [DisconnectReason.restartRequired]: 'Restart required',
    [DisconnectReason.multideviceMismatch]: 'Multi-device mismatch',
  }

  return reasons[statusCode as number] || `Unknown disconnect (${statusCode})`
}

/**
 * Simple helper to wait until the socket is open.
 */
export function waitForOpen(sock: WASocket, timeoutMs = 60000): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      cleanup()
      reject(new Error('Timed out waiting for WhatsApp connection'))
    }, timeoutMs)

    const onUpdate = (update: Partial<ConnectionState>) => {
      if (update.connection === 'open') {
        cleanup()
        resolve()
      }
      if (update.connection === 'close') {
        cleanup()
        reject(new Error(getDisconnectReason(update.lastDisconnect)))
      }
    }

    const cleanup = () => {
      clearTimeout(timer)
      sock.ev.off('connection.update', onUpdate)
    }

    sock.ev.on('connection.update', onUpdate)

    // Already open?
    // (Baileys doesn't expose a direct isOpen, so we rely on events)
  })
}

/**
 * Filter only new meaningful messages (ignores status, protocol, empty, etc.)
 */
export function isMeaningfulMessage(msg: WAMessage): boolean {
  if (!msg.message) return false
  if (msg.key.remoteJid === 'status@broadcast') return false
  if (msg.message.protocolMessage) return false
  if (msg.message.reactionMessage) return false
  return true
}
