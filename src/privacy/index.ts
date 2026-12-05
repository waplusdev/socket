/**
 * waplus — Privacy 0.2.0
 * Block / unblock + blocklist wrappers.
 */

type Sock = Record<string, any>

export async function blockUser(sock: Sock, jid: string): Promise<void> {
  if (typeof sock.updateBlockStatus !== 'function') throw new Error('blockUser needs a Baileys socket with updateBlockStatus')
  const target = jid.includes('@') ? jid : `${String(jid).replace(/\D/g, '')}@s.whatsapp.net`
  await sock.updateBlockStatus(target, 'block')
}

export async function unblockUser(sock: Sock, jid: string): Promise<void> {
  if (typeof sock.updateBlockStatus !== 'function') throw new Error('unblockUser needs a Baileys socket with updateBlockStatus')
  const target = jid.includes('@') ? jid : `${String(jid).replace(/\D/g, '')}@s.whatsapp.net`
  await sock.updateBlockStatus(target, 'unblock')
}

export async function getBlocklist(sock: Sock): Promise<string[]> {
  if (typeof sock.fetchBlocklist !== 'function') return []
  return sock.fetchBlocklist()
}
