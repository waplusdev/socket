/**
 * waplus — Games, fun & automod (0.3.0)
 * Zero-dependency group engagement + moderation helpers.
 * Pure logic is socket-free (testable); send helpers take AnySock.
 */

export type AnySock = any

// ── Games ────────────────────────────────────────────────────

export function rollDice(sides = 6): number {
  const s = Math.max(2, Math.min(100, Math.floor(sides) || 6))
  return 1 + Math.floor(Math.random() * s)
}

export function flipCoin(): 'Heads' | 'Tails' {
  return Math.random() < 0.5 ? 'Heads' : 'Tails'
}

export type RpsChoice = 'rock' | 'paper' | 'scissors'

export function playRps(player: RpsChoice): { bot: RpsChoice; result: 'win' | 'lose' | 'draw' } {
  const choices: RpsChoice[] = ['rock', 'paper', 'scissors']
  const bot = choices[Math.floor(Math.random() * 3)]
  if (bot === player) return { bot, result: 'draw' }
  const win = (player === 'rock' && bot === 'scissors') || (player === 'paper' && bot === 'rock') || (player === 'scissors' && bot === 'paper')
  return { bot, result: win ? 'win' : 'lose' }
}

export function rpsMessage(player: RpsChoice): string {
  const { bot, result } = playRps(player)
  const emoji = { rock: '🪨', paper: '📄', scissors: '✂️' }
  const verdict = result === 'win' ? '🎉 You win!' : result === 'lose' ? '🤖 Bot wins!' : "🤝 It's a draw!"
  return `${emoji[player]} You vs ${emoji[bot]} Bot\n${verdict}`
}

export interface TriviaQuestion {
  q: string
  options: string[]
  answer: number // index
}

const TRIVIA: TriviaQuestion[] = [
  { q: 'What is the capital of Nigeria?', options: ['Lagos', 'Abuja', 'Kano', 'Ibadan'], answer: 1 },
  { q: 'How many sides does a hexagon have?', options: ['5', '6', '7', '8'], answer: 1 },
  { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], answer: 1 },
  { q: 'What does "HTTP" stand for?', options: ['HyperText Transfer Protocol', 'HighText Transfer Program', 'Hyperlink Text Transmission Process', 'Host Transfer Text Protocol'], answer: 0 },
  { q: 'Which year did Nigeria gain independence?', options: ['1957', '1960', '1963', '1970'], answer: 1 },
  { q: 'What is 12 × 12?', options: ['124', '132', '144', '156'], answer: 2 },
]

export function randomTrivia(): TriviaQuestion {
  return TRIVIA[Math.floor(Math.random() * TRIVIA.length)]
}

export function formatTrivia(t: TriviaQuestion): string {
  const letters = ['A', 'B', 'C', 'D']
  const lines = t.options.map((o, i) => `${letters[i]}. ${o}`)
  return `🧠 *Trivia*\n${t.q}\n\n${lines.join('\n')}\n\nReply with A/B/C/D!`
}

export function checkTriviaAnswer(t: TriviaQuestion, reply: string): boolean {
  const letters = ['A', 'B', 'C', 'D']
  const norm = reply.trim().toUpperCase()
  const idx = letters.indexOf(norm) !== -1 ? letters.indexOf(norm) : t.options.findIndex((o) => o.toLowerCase() === norm.toLowerCase())
  return idx === t.answer
}

export interface GuessGame {
  target: number
  attempts: number
  min: number
  max: number
}

export function startGuessGame(min = 1, max = 100): GuessGame {
  return { target: min + Math.floor(Math.random() * (max - min + 1)), attempts: 0, min, max }
}

export function guessNumber(game: GuessGame, n: number): { hint: 'higher' | 'lower' | 'correct'; attempts: number } {
  game.attempts++
  if (n === game.target) return { hint: 'correct', attempts: game.attempts }
  return { hint: n < game.target ? 'higher' : 'lower', attempts: game.attempts }
}

/** Per-chat leaderboard (in-memory). */
export function createLeaderboard() {
  const scores = new Map<string, number>()
  return {
    add(userJid: string, points = 1): number {
      const v = (scores.get(userJid) ?? 0) + points
      scores.set(userJid, v)
      return v
    },
    top(limit = 10): Array<{ jid: string; points: number }> {
      return [...scores.entries()].map(([jid, points]) => ({ jid, points })).sort((a, b) => b.points - a.points).slice(0, limit)
    },
    formatTop(limit = 10): string {
      const rows = this.top(limit)
      if (!rows.length) return '🏆 No scores yet. Play a game!'
      const medals = ['🥇', '🥈', '🥉']
      return '🏆 *Leaderboard*\n' + rows.map((r, i) => `${medals[i] ?? `${i + 1}.`} @${r.jid.replace(/@.*$/, '')} — ${r.points} pts`).join('\n')
    },
    reset(): void {
      scores.clear()
    },
  }
}

// ── Fun (offline quotes / jokes / facts / pickup lines) ──────

const QUOTES = [
  '“The best way out is always through.” — Robert Frost',
  '“Small steps every day.” — waplus philosophy',
  '“Done is better than perfect.” — Sheryl Sandberg',
  '“You miss 100% of the shots you don’t take.” — Wayne Gretzky',
  '“No pressure, no diamonds.” — Thomas Carlyle',
]

const JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs! 🐛',
  'I told my WiFi a joke... it didn’t respond. Bad connection. 📶',
  'Why did the bot go to therapy? Too many unresolved promises. 😅',
  'Debugging: being the detective in a crime movie where you are also the murderer. 🔍',
]

const FACTS = [
  '🍯 Honey never spoils. Archaeologists found edible honey in ancient tombs.',
  '🐙 Octopuses have three hearts.',
  '🌍 Nigeria is Africa’s most populous country.',
  '⚡ A single WhatsApp message travels through more infra than Apollo 11 had onboard.',
]

export function randomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)]
}
export function randomJoke(): string {
  return JOKES[Math.floor(Math.random() * JOKES.length)]
}
export function randomFact(): string {
  return FACTS[Math.floor(Math.random() * FACTS.length)]
}

export function eightBall(question: string): string {
  const answers = ['Yes ✅', 'No ❌', 'Maybe 🤔', 'Ask again later 🔮', 'Definitely! 🎉', 'Don’t count on it 🙈']
  let h = 0
  for (const c of question) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return `🎱 ${question.trim() || '...'}\nAnswer: ${answers[h % answers.length]}`
}

// ── Automod (caps / flood / banned words / warnings) ─────────

export interface AutoModOptions {
  bannedWords?: string[]
  maxCapsRatio?: number // e.g. 0.7
  minLengthForCaps?: number // default 12
  floodWindowMs?: number // default 8000
  floodMax?: number // default 5
  warnLimit?: number // warnings before "action" — default 3
}

export interface AutoModVerdict {
  hit: boolean
  reasons: Array<'banned-word' | 'caps' | 'flood'>
  matched?: string
}

const hitsByUser = new Map<string, number[]>()
const warnsByUser = new Map<string, number>()

export function checkMessage(text: string, sender: string, opts: AutoModOptions = {}): AutoModVerdict {
  const reasons: AutoModVerdict['reasons'] = []
  let matched: string | undefined
  const lower = text.toLowerCase()
  for (const w of opts.bannedWords ?? []) {
    if (w && lower.includes(w.toLowerCase())) {
      reasons.push('banned-word')
      matched = w
      break
    }
  }
  const minLen = opts.minLengthForCaps ?? 12
  if (text.length >= minLen) {
    const letters = text.replace(/[^A-Za-z]/g, '')
    if (letters.length >= 6) {
      const caps = text.replace(/[^A-Z]/g, '').length / letters.length
      if (caps >= (opts.maxCapsRatio ?? 0.7)) reasons.push('caps')
    }
  }
  const now = Date.now()
  const windowMs = opts.floodWindowMs ?? 8000
  const arr = (hitsByUser.get(sender) ?? []).filter((t) => now - t < windowMs)
  arr.push(now)
  hitsByUser.set(sender, arr)
  if (arr.length > (opts.floodMax ?? 5)) reasons.push('flood')
  return { hit: reasons.length > 0, reasons, matched }
}

export function addWarning(sender: string, limit = 3): { warnings: number; exceeded: boolean } {
  const warnings = (warnsByUser.get(sender) ?? 0) + 1
  warnsByUser.set(sender, warnings)
  return { warnings, exceeded: warnings >= limit }
}

export function resetWarnings(sender?: string): void {
  if (sender) warnsByUser.delete(sender)
  else warnsByUser.clear()
}

export function automodNotice(sender: string, verdict: AutoModVerdict): string {
  const short = sender.replace(/@.*$/, '')
  if (verdict.reasons.includes('banned-word')) return `⚠️ @${short}, that word is not allowed here (${verdict.matched}).`
  if (verdict.reasons.includes('flood')) return `⚠️ @${short}, slow down — you are sending too fast.`
  if (verdict.reasons.includes('caps')) return `⚠️ @${short}, please turn off caps lock.`
  return `⚠️ @${short}, please follow the group rules.`
}
