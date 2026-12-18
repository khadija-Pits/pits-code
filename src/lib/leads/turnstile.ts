import 'server-only'

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/**
 * Server-side Turnstile check. Without a secret key (local dev without
 * Turnstile) the check is skipped, but only outside production.
 */
export async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return process.env.NODE_ENV !== 'production'
  if (!token) return false
  try {
    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    })
    const json = (await res.json()) as { success?: boolean }
    return json.success === true
  } catch (err) {
    console.error('[leads] Turnstile verification failed', err)
    return false
  }
}
