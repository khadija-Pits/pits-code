import { cacheLife } from 'next/cache'

/** Year for the copyright line, fixed at build/revalidation time. */
export async function getCopyrightYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}
