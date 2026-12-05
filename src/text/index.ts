/**
 * waplus — WhatsApp text formatting 0.2.0
 * Bold/italic/cards + tables, headers, quotes, mentions,
 *spoiler-safe helpers and pretty dividers.
 */

export function bold(text: string): string {
  return `*${text}*`
}
export function italic(text: string): string {
  return `_${text}_`
}
export function strike(text: string): string {
  return `~${text}~`
}
export function mono(text: string): string {
  return `\`${text}\``
}
export function codeBlock(text: string, language = ''): string {
  return `\`\`\`${language}\n${text}\n\`\`\``
}
export function quote(text: string): string {
  return text.split('\n').map((line) => `> ${line}`).join('\n')
}

export function card(fields: Record<string, string | number | boolean | null | undefined>, title?: string): string {
  const lines: string[] = []
  if (title) lines.push(bold(title), '')
  for (const [key, value] of Object.entries(fields)) {
    if (value === null || value === undefined) continue
    lines.push(`${bold(key)}: ${value}`)
  }
  return lines.join('\n')
}

export function numberedList(items: string[]): string {
  return items.map((item, i) => `${i + 1}. ${item}`).join('\n')
}
export function bulletList(items: string[]): string {
  return items.map((item) => `• ${item}`).join('\n')
}

export function progressBar(current: number, total: number, width = 10): string {
  const ratio = total <= 0 ? 0 : Math.min(1, Math.max(0, current / total))
  const filled = Math.round(ratio * width)
  const empty = width - filled
  const percent = Math.round(ratio * 100)
  return `${'█'.repeat(filled)}${'░'.repeat(empty)} ${percent}%`
}

export function mentionTag(jidOrNumber: string): string {
  const num = String(jidOrNumber).replace(/@.*/, '').replace(/\D/g, '')
  return `@${num}`
}

// ── 0.2.0 ──────────────────────────────────────

/** Section header with divider. */
export function header(title: string, char = '═'): string {
  return `${bold(title)}\n${char.repeat(Math.min(24, Math.max(8, title.length + 4)))}`
}

/** Thin divider line. */
export function divider(char = '─', width = 20): string {
  return char.repeat(width)
}

/** Key-value table using monospace alignment. */
export function table(rows: string[][], opts: { padding?: number } = {}): string {
  const pad = opts.padding ?? 2
  const widths: number[] = []
  for (const row of rows) row.forEach((cell, i) => (widths[i] = Math.max(widths[i] || 0, cell.length)))
  return ['```', ...rows.map((row) => row.map((cell, i) => cell.padEnd(widths[i])).join(' '.repeat(pad))), '```'].join('\n')
}

/** Title + body + footer menu block. */
export function menu(title: string, sections: Record<string, string[]>, footer?: string): string {
  const lines = [bold(title), '']
  for (const [name, cmds] of Object.entries(sections)) {
    lines.push(`*${name}*`)
    for (const c of cmds) lines.push(`• ${c}`)
    lines.push('')
  }
  if (footer) lines.push(`_${footer}_`)
  return lines.join('\n').trim()
}

/** Escape WhatsApp markdown so user input can't break formatting. */
export function escape(text: string): string {
  return text.replace(/([*_~`>])/g, '\\$1')
}

/** Clamp + ellipsis for long bot replies. */
export function excerpt(text: string, max = 200): string {
  return text.length <= max ? text : text.slice(0, max - 1).trimEnd() + '…'
}

/** Fancy small-caps style heading (unicode, safe to send). */
export function smallCaps(text: string): string {
  const map: Record<string, string> = {
    a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ',
    n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
  }
  return text.toLowerCase().split('').map((c) => map[c] || c).join('')
}
