import { HttpError, HttpResponseError, HttpTransportError } from './httpError'

type HttpRequestOptions = Omit<RequestInit, 'credentials' | 'redirect'> & {
  json?: unknown
}

const DEFAULT_ACCEPT = 'application/json, application/problem+json'

function isCancellation(error: unknown, signal?: AbortSignal | null): boolean {
  return (
    signal?.aborted === true ||
    ((error instanceof Error || error instanceof DOMException) && error.name === 'AbortError')
  )
}

function isJsonResponse(response: Response): boolean {
  const contentType = response.headers.get('Content-Type')

  if (contentType === null) {
    return false
  }

  const separator = contentType.indexOf(';')
  const mediaType = (separator === -1 ? contentType : contentType.slice(0, separator))
    .trim()
    .toLowerCase()

  return mediaType === 'application/json' || mediaType.endsWith('+json')
}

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

  const { json, ...requestOptions } = options
  const headers = new Headers(requestOptions.headers)

  if (!headers.has('Accept')) {
    headers.set('Accept', DEFAULT_ACCEPT)
  }

  if ('json' in options) {
    if (requestOptions.body !== undefined) {
      throw new TypeError('HTTP requests cannot specify both body and json')
    }

    const serialized = JSON.stringify(json)

    if (serialized === undefined) {
      throw new TypeError('HTTP request JSON data could not be serialized')
    }

    requestOptions.body = serialized

    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json')
    }
  }

  try {
    return await fetch(`${url.pathname}${url.search}`, {
      ...requestOptions,
      method: requestOptions.method ?? 'GET',
      headers,
      credentials: 'same-origin',
      redirect: 'error',
    })
  } catch (error) {
    if (isCancellation(error, requestOptions.signal)) {
      throw error
    }

    throw new HttpTransportError(error)
  }
}

async function readResponseBody(response: Response, signal?: AbortSignal | null): Promise<string> {
  try {
    return await response.text()
  } catch (error) {
    if (isCancellation(error, signal)) {
      throw error
    }

    if (!response.ok) {
      throw new HttpError(response.status, undefined, { cause: error })
    }

    throw new HttpResponseError(response.status, 'HTTP response body could not be read', {
      cause: error,
    })
  }
}

function createHttpError(response: Response, body: string): HttpError {
  if (!isJsonResponse(response) || body.length === 0) {
    return new HttpError(response.status)
  }

  try {
    const payload: unknown = JSON.parse(body)

    return new HttpError(response.status, payload)
  } catch {
    return new HttpError(response.status)
  }
}

async function readSuccessfulResponse(
  path: string,
  options: HttpRequestOptions,
): Promise<{ response: Response; body: string }> {
  const response = await httpRequest(path, options)
  const body = await readResponseBody(response, options.signal)

  if (!response.ok) {
    throw createHttpError(response, body)
  }

  return { response, body }
}

export async function httpJson<T>(path: string, options: HttpRequestOptions = {}): Promise<T> {
  const { response, body } = await readSuccessfulResponse(path, options)

  if (body.length === 0) {
    throw new HttpResponseError(response.status, 'Expected a JSON response but received no content')
  }

  if (!isJsonResponse(response)) {
    throw new HttpResponseError(response.status, 'Expected a JSON response')
  }

  try {
    return JSON.parse(body) as T
  } catch (error) {
    throw new HttpResponseError(response.status, 'Invalid JSON response', {
      cause: error,
    })
  }
}

export async function httpVoid(path: string, options: HttpRequestOptions = {}): Promise<void> {
  const { response, body } = await readSuccessfulResponse(path, options)

  if (body.length > 0) {
    throw new HttpResponseError(response.status, 'Expected an empty HTTP response')
  }
}
