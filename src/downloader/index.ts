/**
 * waplus — safe URL download helpers for bot media pipelines.
 */

import { createWriteStream } from 'node:fs'
import { mkdir, rename, rm } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { Readable } from 'node:stream'
import { randomBytes } from 'node:crypto'

export interface DownloadOptions {
  directory?: string
  filename?: string
  maxBytes?: number
  timeoutMs?: number
  headers?: Record<string, string>
}

export interface DownloadResult {
  path: string
  filename: string
  contentType: string | null
  bytes: number
}

function safeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 180) || `download-${randomBytes(5).toString('hex')}`
}

export async function downloadUrl(url: string, options: DownloadOptions = {}): Promise<Buffer> {
  const { maxBytes = 50 * 1024 * 1024, timeoutMs = 30_000, headers } = options
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, { headers, signal: controller.signal })
    if (!response.ok) throw new Error(`Download failed with ${response.status}`)
    const declared = Number(response.headers.get('content-length') || 0)
    if (declared > maxBytes) throw new Error(`Download exceeds ${maxBytes} byte limit`)
    if (!response.body) throw new Error('Download returned an empty body')

    const reader = response.body.getReader()
    const chunks: Buffer[] = []
    let total = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel()
        throw new Error(`Download exceeds ${maxBytes} byte limit`)
      }
      chunks.push(Buffer.from(value))
    }
    return Buffer.concat(chunks)
  } finally {
    clearTimeout(timer)
  }
}

export async function downloadUrlToFile(url: string, options: DownloadOptions = {}): Promise<DownloadResult> {
  const directory = options.directory || join(process.cwd(), 'downloads')
  const timeoutMs = options.timeoutMs ?? 30_000
  const maxBytes = options.maxBytes ?? 50 * 1024 * 1024

  await mkdir(directory, { recursive: true })

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, { headers: options.headers, signal: controller.signal })
    if (!response.ok || !response.body) throw new Error(`Download failed with ${response.status}`)

    const filename = safeName(
      options.filename || new URL(url).pathname.split('/').pop() || `download-${Date.now()}`,
    )
    const destination = join(directory, filename)
    const temporary = `${destination}.part`
    let bytes = 0

    try {
      await pipeline(
        Readable.fromWeb(response.body as globalThis.ReadableStream),
        async function* (source) {
          for await (const chunk of source) {
            bytes += Buffer.byteLength(chunk)
            if (bytes > maxBytes) throw new Error('Download exceeds byte limit')
            yield chunk
          }
        },
        createWriteStream(temporary),
      )
      await rename(temporary, destination)
      return {
        path: destination,
        filename,
        contentType: response.headers.get('content-type'),
        bytes,
      }
    } catch (error) {
      await rm(temporary, { force: true })
      throw error
    }
  } finally {
    clearTimeout(timer)
  }
}

export function extensionFromContentType(contentType: string | null): string {
  const type = contentType?.split(';')[0]?.trim()
  const map: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'video/mp4': '.mp4',
    'audio/mpeg': '.mp3',
    'audio/ogg': '.ogg',
    'application/pdf': '.pdf',
  }
  return map[type || ''] || extname(type || '') || ''
}
