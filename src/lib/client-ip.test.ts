import { afterEach, describe, expect, it, vi } from 'vitest'
import { clientIp } from './client-ip'

describe('clientIp', () => {
  afterEach(() => vi.unstubAllEnvs())

  const forged = new Headers({
    'x-forwarded-for': '1.1.1.1, 2.2.2.2',
    'cf-connecting-ip': '2.2.2.2',
  })

  it('ignores a forged x-forwarded-for on Cloudflare', () => {
    vi.stubEnv('VERCEL', '')
    expect(clientIp(forged)).toBe('2.2.2.2')
  })

  it('ignores a forged cf-connecting-ip on Vercel', () => {
    vi.stubEnv('VERCEL', '1')
    expect(clientIp(forged)).toBe('1.1.1.1')
  })

  it('falls back to x-forwarded-for, then null', () => {
    vi.stubEnv('VERCEL', '')
    expect(clientIp(new Headers({ 'x-forwarded-for': '3.3.3.3' }))).toBe('3.3.3.3')
    expect(clientIp(new Headers())).toBeNull()
  })
})
