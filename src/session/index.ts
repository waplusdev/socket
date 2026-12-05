/**
 * waplus — Session helpers
 * Small utilities around auth state and connection lifecycle.
 */

import { mkdir, copyFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * Ensure an auth directory exists.
 */
export async function ensureAuthDir(dir = './auth'): Promise<string> {
  await mkdir(dir, { recursive: true })
  return dir
}

/**
 * Backup a multi-file auth directory to a timestamped folder.
 * Returns the backup path.
 */
export async function backupAuthDir(
  authDir = './auth',
  backupRoot = './auth-backups',
): Promise<string> {
  await mkdir(backupRoot, { recursive: true })
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const target = join(backupRoot, `auth-${stamp}`)
  await mkdir(target, { recursive: true })

  let entries: string[] = []
  try {
    entries = await readdir(authDir)
  } catch {
    return target
  }

  for (const name of entries) {
    const src = join(authDir, name)
    const info = await stat(src)
    if (info.isFile()) {
      await copyFile(src, join(target, name))
    }
  }

  return target
}

/**
 * Extract a clean bot number from sock.user.id
 * (strips device suffix like :XX)
 */
export function getBotNumber(sockUserId: string | undefined | null): string | null {
  if (!sockUserId) return null
  const base = sockUserId.split(':')[0]
  return base.includes('@') ? base.split('@')[0] : base
}

/**
 * Build the bot's user JID from sock.user
 */
export function getBotJid(sockUserId: string | undefined | null): string | null {
  const num = getBotNumber(sockUserId)
  return num ? `${num}@s.whatsapp.net` : null
}
