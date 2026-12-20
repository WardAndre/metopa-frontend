import { httpJson } from './httpClient'

export async function fetchCsrfHeaders(signal?: AbortSignal): Promise<Headers> {
  const payload = await httpJson<unknown>('/api/auth/csrf', {
    cache: 'no-store',
    signal,
  })

  if (
    typeof payload !== 'object' ||
    payload === null ||
    Array.isArray(payload) ||
    !('headerName' in payload) ||
    typeof payload.headerName !== 'string' ||
    payload.headerName.trim().length === 0 ||
    !('token' in payload) ||
    typeof payload.token !== 'string' ||
    payload.token.trim().length === 0
  ) {
    throw new TypeError('Invalid CSRF token response')
  }

  try {
    return new Headers([[payload.headerName, payload.token]])
  } catch {
    throw new TypeError('Invalid CSRF token response')
  }
}
