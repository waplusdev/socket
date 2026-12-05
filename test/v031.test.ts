import { describe, expect, it } from 'vitest'
import {
  SUPPORTED_SOCKET_PACKAGES,
  detectSocketProvider,
  isCompatibleSocket,
  probeSocketCapabilities,
  universalRequestPairingCode,
} from '../src/providers/index.js'
import {
  buildAntiDeleteNotice,
  extractSuspiciousLinks,
  isForbiddenLink,
  renderGreeting,
  inspectViewOnce,
  tallyPollUpdates,
  formatPollTally,
  asEphemeral,
  bulkSend,
} from '../src/premium/index.js'
import { prettyPairingCode, parseCallEvent, createHealthMonitor } from '../src/extra/index.js'

describe('v0.3.0 providers', () => {
  it('lists all supported forks', () => {
    expect(SUPPORTED_SOCKET_PACKAGES.join(' ')).toContain('@whiskeysockets/baileys')
    expect(SUPPORTED_SOCKET_PACKAGES.join(' ')).toContain('@musteqeem/baileys')
  })
  it('detects provider hints without throwing', () => {
    expect(detectSocketProvider(null).id).toBe('unknown')
    expect(detectSocketProvider({ providerId: 'musteqeem-fork' }).id).toBe('musteqeem')
    expect(detectSocketProvider({ provider: 'plogme' }).id).toBe('plogme')
    expect(detectSocketProvider({ brand: 'XADON' }).id).toBe('xadon')
  })
  it('validates compatible sockets structurally', () => {
    const sock: any = { ev: { on() {}, off() {} }, sendMessage: async () => ({}) }
    expect(isCompatibleSocket(sock)).toBe(true)
    expect(isCompatibleSocket({})).toBe(false)
    expect(probeSocketCapabilities(sock).hasSendMessage).toBe(true)
  })
  it('rejects bad pairing input fork-agnostically', async () => {
    const sock: any = { ev: { on() {}, off() {} }, sendMessage: async () => ({}) }
    await expect(universalRequestPairingCode(sock, '')).rejects.toThrow()
  })
})

describe('v0.3.0 premium', () => {
  it('builds anti-delete notices', () => {
    const n = buildAntiDeleteNotice('2348012345678@s.whatsapp.net', 'hello')
    expect(n).toContain('Anti-delete')
    expect(n).toContain('hello')
  })
  it('detects links', () => {
    expect(extractSuspiciousLinks('join https://chat.whatsapp.com/abc now')).toHaveLength(1)
    expect(isForbiddenLink('visit https://spam.example/x')).toBe(true)
    expect(isForbiddenLink('visit https://spam.example/x', { allowlist: ['spam.example'] })).toBe(false)
    expect(isForbiddenLink('no links here')).toBe(false)
  })
  it('renders greetings', () => {
    expect(renderGreeting('Hi {user} in {group} #{count}', { user: ' Ada', group: 'G', count: 42 })).toContain('Ada')
  })
  it('inspects view-once', () => {
    expect(inspectViewOnce({ message: { conversation: 'hi' } }).isViewOnce).toBe(false)
    expect(inspectViewOnce({ message: { viewOnceMessage: { message: { imageMessage: {} } } } }).isViewOnce).toBe(true)
  })
  it('tallies polls', () => {
    const creation: any = {
      key: { id: 'p1' },
      pollCreationMessageV3: { name: 'Best?', options: [{ optionName: 'A' }, { optionName: 'B' }] },
    }
    const tally = tallyPollUpdates(creation, [
      { key: { remoteJid: 'g@g.us', participant: 'u1@s.whatsapp.net' }, message: { pollUpdateMessage: { vote: { selectedOptions: ['A'] } } } },
      { key: { remoteJid: 'g@g.us', participant: 'u2@s.whatsapp.net' }, message: { pollUpdateMessage: { vote: { selectedOptions: ['B'] } } } },
    ])
    expect(tally.totalVotes).toBe(2)
    expect(formatPollTally(tally)).toContain('Best?')
  })
  it('wraps ephemeral + bulk sends with pacing', async () => {
    const w = asEphemeral({ conversation: 'hi' }, 60)
    expect(w.ephemeralMessage.ephemeralExpiration).toBe(60)
    const sent: string[] = []
    const sock: any = { sendMessage: async (jid: string, c: any) => void sent.push(jid + ':' + c.text) }
    const r = await bulkSend(sock, ['a@s.whatsapp.net', 'b@s.whatsapp.net'], 'hi', { delayMs: 1, jitterMs: 0 })
    expect(r.sent).toBe(2)
    expect(sent).toHaveLength(2)
  })
})

describe('v0.3.0 extra', () => {
  it('formats pairing codes + parses calls', () => {
    expect(prettyPairingCode('abcd1234')).toBe('ABCD-1234')
    const call = parseCallEvent({ call: { id: 'c1', from: '2348@s.whatsapp.net', isVideo: false } })
    expect(call?.id).toBe('c1')
    expect(parseCallEvent(null)).toBeNull()
  })
  it('monitors health with backoff', () => {
    const handlers: Record<string, any> = {}
    const sock: any = { ev: { on: (e: string, h: any) => void (handlers[e] = h), off: () => undefined } }
    const mon = createHealthMonitor(sock, { baseDelayMs: 100, maxDelayMs: 1000 })
    handlers['connection.update']({ connection: 'close' })
    expect(mon.attempts).toBe(1)
    expect(mon.nextDelayMs()).toBeGreaterThan(0)
    handlers['connection.update']({ connection: 'open' })
    expect(mon.attempts).toBe(0)
    mon.stop()
  })
})
