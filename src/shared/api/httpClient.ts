type HttpRequestOptions = Omit<RequestInit, 'credentials' | 'redirect'>

const DEFAULT_ACCEPT = 'application/json, application/problem+json'

export async function httpRequest(
  path: string,
  options: HttpRequestOptions = {},
): Promise<Response> {
  if (!path.startsWith('/api/')) {
    throw new TypeError('HTTP requests must use a relative /api/ path')
  }

  const url = new URL(path, 'https://metopa.invalid')

  if (!url.pathname.startsWith('/api/')) {
    throw new TypeError('HTTP requests must remain within the /api/ path')
  }

  const headers = new Headers(options.headers)

  if (!headers.has('Accept')) {
    headers.set('Accept', DEFAULT_ACCEPT)
  }

  return fetch(`${url.pathname}${url.search}`, {
    ...options,
    method: options.method ?? 'GET',
    headers,
    credentials: 'same-origin',
    redirect: 'error',
  })
}
