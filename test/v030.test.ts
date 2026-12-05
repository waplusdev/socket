import { describe, expect, it } from 'vitest'
import {
  loadingBarFrames,
  typingDotsFrames,
  rocketFrames,
  diceFrames,
  spinnerFrames,
  waveFrames,
  matrixFrames,
  countdownFrames,
  heartFrames,
  fireworksFrames,
  playAnimation,
  ANIMATIONS,
} from '../src/anim/index.js'
import {
  rollDice,
  flipCoin,
  playRps,
  randomTrivia,
  formatTrivia,
  checkTriviaAnswer,
  startGuessGame,
  guessNumber,
  createLeaderboard,
  randomQuote,
  randomJoke,
  randomFact,
  eightBall,
  checkMessage,
  addWarning,
  resetWarnings,
} from '../src/games/index.js'
import { buildRouteTable } from '../src/server/index.js'

describe('v0.3.0 animations (10 premium)', () => {
  it('exposes 10+ named animations', () => {
    for (const name of ['loading', 'typing', 'rocket', 'dice', 'spinner', 'wave', 'matrix', 'countdown', 'heart', 'fireworks'] as const) {
      expect(ANIMATIONS[name], name).toBeTypeOf('function')
    }
  })
  it('every generator returns 2+ frames', () => {
    const all = [loadingBarFrames(), typingDotsFrames(), rocketFrames(), diceFrames(), spinnerFrames(), waveFrames(), matrixFrames(), countdownFrames(), heartFrames(), fireworksFrames()]
    for (const frames of all) expect(frames.length).toBeGreaterThanOrEqual(2)
  })
  it('player sends once then edits per frame', async () => {
    const calls: any[] = []
    const sock: any = { sendMessage: async (jid: string, c: any) => (calls.push({ jid, c }), { key: { id: 'm1', remoteJid: jid } }) }
    const r = await playAnimation(sock, 'chat@g.us', ['a', 'b', 'c'], { intervalMs: 120 })
    expect(r.framesPlayed).toBe(3)
    expect(calls).toHaveLength(3)
    expect(calls[1].c.edit).toBeDefined()
  })
})

describe('v0.3.0 games + fun + automod', () => {
  it('dice / coin stay in range', () => {
    for (let i = 0; i < 50; i++) {
      const d = rollDice(6)
      expect(d).toBeGreaterThanOrEqual(1)
      expect(d).toBeLessThanOrEqual(6)
      expect(['Heads', 'Tails']).toContain(flipCoin())
    }
  })
  it('rps + trivia work', () => {
    expect(['win', 'lose', 'draw']).toContain(playRps('rock').result)
    const t = randomTrivia()
    expect(formatTrivia(t)).toContain('Trivia')
    expect(checkTriviaAnswer(t, ['A', 'B', 'C', 'D'][t.answer])).toBe(true)
  })
  it('guess game + leaderboard', () => {
    const g = startGuessGame(1, 10)
    const r = guessNumber(g, g.target)
    expect(r.hint).toBe('correct')
    const lb = createLeaderboard()
    lb.add('u@s.whatsapp.net', 5)
    expect(lb.formatTop()).toContain('Leaderboard')
  })
  it('fun packs return text', () => {
    expect(randomQuote().length).toBeGreaterThan(0)
    expect(randomJoke().length).toBeGreaterThan(0)
    expect(randomFact().length).toBeGreaterThan(0)
    expect(eightBall('will this pass?')).toContain('Answer')
  })
  it('automod catches banned words / caps / flood', () => {
    resetWarnings()
    expect(checkMessage('you are a spammer', 'u@s.whatsapp.net', { bannedWords: ['spammer'] }).hit).toBe(true)
    expect(checkMessage('HELLO THIS IS ALL CAPS SHOUTING', 'u2@s.whatsapp.net').reasons).toContain('caps')
    const w = addWarning('u@s.whatsapp.net', 1)
    expect(w.exceeded).toBe(true)
  })
})

describe('v0.3.0 server (waplus as API)', () => {
  it('route table exposes REST surface', async () => {
    const sent: any[] = []
    const sock: any = {
      user: { id: '2348012345678:1@s.whatsapp.net' },
      sendMessage: async (jid: string, c: any) => (sent.push({ jid, c }), { key: { id: 'm1' } }),
      groupInviteCode: async () => 'ABC123',
      groupParticipantsUpdate: async () => ({ ok: true }),
    }
    const routes = buildRouteTable(sock)
    expect(Object.keys(routes)).toContain('POST /send')
    expect(Object.keys(routes)).toContain('POST /broadcast')
    const health = await routes['GET /health']({ body: {}, sock })
    expect(health.data.ok).toBe(true)
    const send = await routes['POST /send']({ body: { to: 'a@s.whatsapp.net', text: 'hi' }, sock })
    expect(send.data.ok).toBe(true)
    const bad = await routes['POST /send']({ body: {}, sock })
    expect(bad.status).toBe(400)
  })
})
