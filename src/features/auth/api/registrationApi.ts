import { fetchCsrfHeaders } from '../../../shared/api/csrf'
import { httpJson } from '../../../shared/api/httpClient'

export interface RegistrationRequest {
  username: string
  email: string
  displayName: string
  password: string
}

export interface RegistrationResponse {
  id: string
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function registerUser(
  request: RegistrationRequest,
  signal?: AbortSignal,
): Promise<RegistrationResponse> {
  const headers = await fetchCsrfHeaders(signal)

  const payload = await httpJson<unknown>('/api/users', {
    method: 'POST',
    json: {
      username: request.username,
      email: request.email,
      displayName: request.displayName,
      password: request.password,
    },
    headers,
    signal,
  })

  if (
    typeof payload !== 'object' ||
    payload === null ||
    Array.isArray(payload) ||
    !('id' in payload) ||
    typeof payload.id !== 'string' ||
    payload.id.length !== 36 ||
    !UUID_PATTERN.test(payload.id)
  ) {
    throw new TypeError('Invalid registration response')
  }

  return {
    id: payload.id,
  }
}
