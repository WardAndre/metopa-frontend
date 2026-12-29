import { matchPath } from 'react-router'

const INTERNAL_ORIGIN = 'https://metopa.invalid'

const PROTECTED_ROUTE_PATTERNS = [
  '/library',
  '/studio',
  '/studio/works/new',
  '/studio/works/:workId',
  '/studio/works/:workId/edit',
  '/studio/works/:workId/installments/:installmentId',
  '/studio/works/:workId/installments/:installmentId/preview',
  '/admin/moderation',
] as const

function isSafePathSegment(segment: string): boolean {
  return (
    segment !== '.' &&
    segment !== '..' &&
    !segment.includes('/') &&
    !segment.includes('\\') &&
    !segment.includes('%') &&
    !/\p{Cc}/u.test(segment)
  )
}

export function validateReturnDestination(value: unknown): string | null {
  if (
    typeof value !== 'string' ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    /\p{Cc}/u.test(value)
  ) {
    return null
  }

  const [pathname = ''] = value.split(/[?#]/, 1)

  if (pathname.includes('\\') || pathname.includes('//')) {
    return null
  }

  try {
    const url = new URL(value, INTERNAL_ORIGIN)

    if (url.origin !== INTERNAL_ORIGIN || url.pathname !== pathname) {
      return null
    }

    const segments = pathname.split('/').map((segment) => decodeURIComponent(segment))

    if (!segments.every(isSafePathSegment)) {
      return null
    }

    const isProtectedRoute = PROTECTED_ROUTE_PATTERNS.some(
      (pattern) => matchPath({ path: pattern, end: true }, pathname) !== null,
    )

    return isProtectedRoute ? value : null
  } catch {
    return null
  }
}

export function readReturnDestination(state: unknown): string | null {
  if (
    typeof state !== 'object' ||
    state === null ||
    Array.isArray(state) ||
    !('returnTo' in state)
  ) {
    return null
  }

  return validateReturnDestination(state.returnTo)
}
