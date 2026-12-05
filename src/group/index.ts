/**
 * waplus — Group helpers 0.2.0
 * Metadata + full moderation toolkit (promote/demote/kick,
 * subject/description/settings, invites, join-request approval).
 */

import type { GroupMetadata, WASocket, WAMessage } from '@whiskeysockets/baileys'
import { toUserJid, jidToNumber } from '../jid/index.js'
import { getChatJid, getSender, isGroupMessage } from '../message/index.js'

export async function getGroupMeta(sock: WASocket, jid: string): Promise<GroupMetadata> {
  return sock.groupMetadata(jid)
}

export async function isGroupAdmin(sock: WASocket, groupJid: string, userJid: string): Promise<boolean> {
  const meta = await getGroupMeta(sock, groupJid)
  const target = jidToNumber(toUserJid(userJid))
  const participant = meta.participants.find((p) => jidToNumber(p.id) === target || p.id === userJid)
  return participant?.admin === 'admin' || participant?.admin === 'superadmin'
}

export async function isBotAdmin(sock: WASocket, groupJid: string): Promise<boolean> {
  const botJid = sock.user?.id
  if (!botJid) return false
  const clean = botJid.split(':')[0] + '@s.whatsapp.net'
  return isGroupAdmin(sock, groupJid, clean)
}

export async function getGroupAdmins(sock: WASocket, groupJid: string): Promise<string[]> {
  const meta = await getGroupMeta(sock, groupJid)
  return meta.participants.filter((p) => p.admin === 'admin' || p.admin === 'superadmin').map((p) => p.id)
}

export async function getParticipantCount(sock: WASocket, groupJid: string): Promise<number> {
  const meta = await getGroupMeta(sock, groupJid)
  return meta.participants.length
}

export async function isSenderAdmin(sock: WASocket, message: WAMessage): Promise<boolean> {
  if (!isGroupMessage(message)) return false
  return isGroupAdmin(sock, getChatJid(message), getSender(message))
}

// ── 0.2.0 moderation ───────────────────────────

/** Kick members (bot must be admin). */
export async function kickMembers(sock: WASocket, groupJid: string, members: string[]): Promise<void> {
  await sock.groupParticipantsUpdate(groupJid, members, 'remove')
}

/** Add members (works when group allows / numbers are reachable). */
export async function addMembers(sock: WASocket, groupJid: string, members: string[]): Promise<void> {
  await sock.groupParticipantsUpdate(groupJid, members, 'add')
}

/** Promote members to admin. */
export async function promoteAdmins(sock: WASocket, groupJid: string, members: string[]): Promise<void> {
  await sock.groupParticipantsUpdate(groupJid, members, 'promote')
}

/** Demote admins back to members. */
export async function demoteAdmins(sock: WASocket, groupJid: string, members: string[]): Promise<void> {
  await sock.groupParticipantsUpdate(groupJid, members, 'demote')
}

/** Change group subject (title). */
export async function updateSubject(sock: WASocket, groupJid: string, subject: string): Promise<void> {
  await sock.groupUpdateSubject(groupJid, subject)
}

/** Change group description. */
export async function updateDescription(sock: WASocket, groupJid: string, description: string): Promise<void> {
  await sock.groupUpdateDescription(groupJid, description)
}

/** Lock / unlock group settings. */
export async function updateGroupSetting(
  sock: WASocket,
  groupJid: string,
  setting: 'announcement' | 'not_announcement' | 'locked' | 'unlocked',
): Promise<void> {
  await sock.groupSettingUpdate(groupJid, setting as any)
}

/** Leave a group. */
export async function leaveGroup(sock: WASocket, groupJid: string): Promise<void> {
  await sock.groupLeave(groupJid)
}

/** Get (or create) the group invite code. */
export async function getInviteCode(sock: WASocket, groupJid: string): Promise<string> {
  return (await sock.groupInviteCode(groupJid)) as string
}

/** Build a full invite link from the code. */
export async function getInviteLink(sock: WASocket, groupJid: string): Promise<string> {
  const code = await getInviteCode(sock, groupJid)
  return `https://chat.whatsapp.com/${code}`
}

/** Revoke the current invite link. */
export async function revokeInvite(sock: WASocket, groupJid: string): Promise<string> {
  return (await sock.groupRevokeInvite(groupJid)) as string
}

/** Join a group via invite code. */
export async function joinWithInvite(sock: WASocket, code: string): Promise<string | undefined> {
  const clean = code.split('/').pop() || code
  return sock.groupAcceptInvite(clean)
}

/** Approve / reject pending join requests. */
export async function approveJoinRequest(sock: WASocket, groupJid: string, participant: string, approve = true): Promise<void> {
  const fn = (sock as any).groupRequestParticipantsUpdate
  if (typeof fn !== 'function') throw new Error('Your Baileys version does not support join-request approval')
  await fn(groupJid, [participant], approve ? 'approve' : 'reject')
}

/** List pending join requests (where supported). */
export async function getJoinRequests(sock: WASocket, groupJid: string): Promise<any[]> {
  const fn = (sock as any).groupRequestParticipantsList
  if (typeof fn !== 'function') return []
  return fn(groupJid)
}

/** Group summary card for help / info commands. */
export async function groupInfoCard(sock: WASocket, groupJid: string): Promise<string> {
  const meta = await getGroupMeta(sock, groupJid)
  const admins = meta.participants.filter((p) => p.admin).length
  return [`*${meta.subject}*`, '', `👥 Members: ${meta.participants.length}`, `🛡️ Admins: ${admins}`, `🆔 ${groupJid}`, meta.desc ? `\n📝 ${meta.desc.slice(0, 300)}` : ''].join('\n').trim()
}
