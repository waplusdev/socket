/**
 * waplus — Premium animations (0.3.0) · 10+ WhatsApp text animations
 * ─────────────────────────────────────────────────────────────
 * Each animation = pure frame generator (testable, no socket) +
 * a one-line player that sends one message and edits it in place.
 *
 * All players accept AnySock so they work on every supported fork.
 */

export type AnySock = any

export interface PlayOptions {
  /** ms between frames. Default 450. */
  intervalMs?: number
  /** Mentions attached to the first send. */
  mentions?: string[]
  /** Quote the trigger message on the first send. */
  quoted?: any
  /** AbortSignal to stop early. */
  signal?: AbortSignal
  /** Repeat the sequence this many times. Default 1. */
  loops?: number
}

function buildFrames(list: string[]): string[] {
  return [...list]
}

/* 1 — Loading bar */
export function loadingBarFrames(width = 12): string[] {
  const out: string[] = []
  for (let i = 0; i <= width; i++) {
    out.push(`⏳ Loading...\n[${'█'.repeat(i)}${'░'.repeat(width - i)}] ${Math.round((i / width) * 100)}%`)
  }
  out.push('✅ Done!')
  return buildFrames(out)
}

/* 2 — Typing dots */
export function typingDotsFrames(text = 'Thinking', cycles = 3): string[] {
  const dots = ['.', '..', '...', '....']
  const out: string[] = []
  for (let c = 0; c < cycles; c++) for (const d of dots) out.push(`${text}${d}`)
  out.push(`${text} ✅`)
  return buildFrames(out)
}

/* 3 — Rocket launch */
export function rocketFrames(): string[] {
  return buildFrames([
    '🚀 Preparing...\n🌍\n|\n|\n🚀',
    '🚀 Liftoff!\n🌍\n|\n🚀\n',
    '🚀 Climbing...\n🚀\n☁️\n\n🌍',
    '🚀 Stage 2...\n☁️\n🚀\n✨\n',
    '🛰️ Orbit achieved! 🚀✨🌍',
  ])
}

/* 4 — Dice roll */
export function diceFrames(final = '🎲 6'): string[] {
  const faces = ['🎲 1', '🎲 2', '🎲 3', '🎲 4', '🎲 5', '🎲 6']
  const out = [...faces, ...faces.slice(0, 3), `🎯 Result: ${final}`]
  return buildFrames(out)
}

/* 5 — Spinner / progress ring */
export function spinnerFrames(label = 'Processing', cycles = 2): string[] {
  const spin = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']
  const out: string[] = []
  for (let c = 0; c < cycles; c++) for (const s of spin) out.push(`${s} ${label}...`)
  out.push(`✅ ${label} complete!`)
  return buildFrames(out)
}

/* 6 — Wave */
export function waveFrames(width = 10, steps = 12): string[] {
  const out: string[] = []
  for (let s = 0; s < steps; s++) {
    const pos = Math.round(((Math.sin((s / steps) * Math.PI * 2) + 1) / 2) * (width - 1))
    out.push('🌊' + '─'.repeat(pos) + '🏄' + '─'.repeat(width - 1 - pos) + '🌊')
  }
  return buildFrames(out)
}

/* 7 — Matrix rain */
export function matrixFrames(rows = 5): string[] {
  const glyphs = ['ﾊ', 'ﾐ', 'ﾋ', 'ｰ', 'ｳ', 'ｼ', 'ﾅ', 'ﾓ', 'ﾆ', 'ｻ', '01', '10']
  const out: string[] = []
  let pick = 0
  for (let r = 0; r < rows; r++) {
    const line = Array.from({ length: 8 }, () => glyphs[(pick++) % glyphs.length]).join(' ')
    out.push(`\`\`\`\n${line}\n${out.length ? out[out.length - 1].replace(/```/g, '') : ''}\`\`\``.slice(0, 400))
  }
  out.push('💊 Wake up... waplus has you. 🐇')
  return buildFrames(out)
}

/* 8 — Countdown */
export function countdownFrames(from = 5): string[] {
  const out: string[] = []
  for (let i = from; i >= 1; i--) out.push(`${i}... ${'🔢'.repeat(1)}`)
  out.push('🎉 GO! 🎉')
  return buildFrames(out)
}

/* 9 — Heartbeat pulse */
export function heartFrames(beats = 4): string[] {
  const out: string[] = []
  for (let b = 0; b < beats; b++) {
    out.push('🤍 Sending love...')
    out.push('❤️ Sending love... ❤️')
    out.push('💖💖💖')
  }
  out.push('💝 Delivered with waplus!')
  return buildFrames(out)
}

/* 10 — Fireworks */
export function fireworksFrames(): string[] {
  return buildFrames([
    '🎇 Lighting the fuse...',
    '🎇 *fizz* . . .',
    '💥 *BOOM*',
    '🎆🎇🎆\n✨✨✨\n🎇🎆🎇',
    '🌟🌟🌟 Celebration! 🌟🌟🌟',
  ])
}

/* BONUS — Coin flip */
export function coinFlipFrames(): string[] {
  return buildFrames(['🪙 Flipping...', '🪙 . . .', '👑 Heads!', '⚖️ Final: 👑 Heads'])
}

/* BONUS — Slot machine */
export function slotsFrames(): string[] {
  const reels = ['🍒', '🍋', '⭐', '💎', '7️⃣']
  let n = 0
  const spin = () => [reels[n++ % reels.length], reels[n++ % reels.length], reels[n++ % reels.length]].join(' | ')
  return buildFrames([`🎰 ${spin()}`, `🎰 ${spin()}`, `🎰 ${spin()}`, '🎰 ⭐ | ⭐ | ⭐\n🎉 JACKPOT!'])
}

export const ANIMATIONS = {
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
  slots: slotsFrames,
} as const

export type AnimationName = keyof typeof ANIMATIONS

/**
 * Core player: send once, then edit the same message per frame.
 * Falls back to re-sending if the fork rejects edits.
 */
export async function playAnimation(
  sock: AnySock,
  chatJid: string,
  frames: string[],
  opts: PlayOptions = {},
): Promise<{ messageId?: string; framesPlayed: number; stopped: boolean }> {
  if (!frames.length) return { framesPlayed: 0, stopped: false }
  const intervalMs = Math.max(120, opts.intervalMs ?? 450)
  const loops = Math.max(1, opts.loops ?? 1)
  const sent = await sock.sendMessage(
    chatJid,
    { text: frames[0] },
    { ...(opts.quoted ? { quoted: opts.quoted } : {}), ...(opts.mentions ? { mentions: opts.mentions } : {}) } as any,
  )
  const key = sent?.key
  let played = 1
  let stopped = false
  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
  for (let l = 0; l < loops; l++) {
    for (let i = l === 0 ? 1 : 0; i < frames.length; i++) {
      if (opts.signal?.aborted) {
        stopped = true
        return { messageId: key?.id, framesPlayed: played, stopped }
      }
      await sleep(intervalMs)
      try {
        await sock.sendMessage(chatJid, { text: frames[i], edit: key })
      } catch {
        await sock.sendMessage(chatJid, { text: frames[i] }).catch(() => undefined)
      }
      played++
    }
  }
  return { messageId: key?.id, framesPlayed: played, stopped }
}

/** Play a named animation with default frames. */
export async function playNamed(sock: AnySock, chatJid: string, name: AnimationName, opts: PlayOptions = {}) {
  const frames = (ANIMATIONS[name] as (...a: any[]) => string[])()
  return playAnimation(sock, chatJid, frames, opts)
}

// One-line convenience wrappers (the "10 premium animations")
export const animLoading = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, loadingBarFrames(), o)
export const animTyping = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, typingDotsFrames(), o)
export const animRocket = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, rocketFrames(), o)
export const animDice = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, diceFrames(), o)
export const animSpinner = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, spinnerFrames(), o)
export const animWave = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, waveFrames(), o)
export const animMatrix = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, matrixFrames(), o)
export const animCountdown = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, countdownFrames(), o)
export const animHeart = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, heartFrames(), o)
export const animFireworks = (s: AnySock, j: string, o?: PlayOptions) => playAnimation(s, j, fireworksFrames(), o)
