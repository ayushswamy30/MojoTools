/**
 * Visitor IP for rate limits and Turnstile. On Cloudflare only `cf-connecting-ip` is trustworthy:
 * visitors can send their own `x-forwarded-for` and Cloudflare appends to it. Vercel is the
 * opposite, it overwrites `x-forwarded-for` but passes a forged `cf-connecting-ip` through.
 */
export function clientIp(headers: Headers): string | null {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
  if (process.env.VERCEL) return forwarded
  return headers.get('cf-connecting-ip') || forwarded
}
