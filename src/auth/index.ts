/**
 * waplus — Auth / pairing helpers 0.2.0
 * QR + pairing-code conveniences so you never dig
 * through Baileys connection events again.
 */

export interface PairingOptions {
  timeoutMs?: number
}

/** Request a pairing code for a phone number (no QR scan needed). */
export async function requestPairingCode(
  sock: { requestPairingCode: (phone: string) => Promise<string | undefined> },
  phone: string | number,
  _opts: PairingOptions = {},
): Promise<string> {
  const digits = String(phone).replace(/\D/g, '')
  if (digits.length < 10) throw new Error(`Invalid phone for pairing: ${phone}`)
  const code = await sock.requestPairingCode(digits)
  if (!code) throw new Error('Baileys returned an empty pairing code')
  return code
}

/** Format an 8-char pairing code as XXXX-XXXX (easier to read on camera). */
export function formatPairingCode(code: string): string {
  const clean = code.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
  return clean.length === 8 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean
}

/** Print a terminal-friendly QR hint (Baileys still owns actual QR data). */
export function printQrHint(qr?: string): void {
  if (!qr) {
    console.log('[waplus] Waiting for QR… listen to connection.update { qr } and render it with qrcode-terminal.')
    return
  }
  console.log(`[waplus] QR received (${qr.length} chars). Render it with:\n  npx qrcode-terminal or printQRInTerminal: true`)
}
