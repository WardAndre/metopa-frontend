import { fetchCsrfHeaders } from '../../../shared/api/csrf'
import { httpJson, httpVoid } from '../../../shared/api/httpClient'

export type UserRole = 'USER' | 'ADMIN'

export interface CurrentUser {
  username: string
  roles: UserRole[]
}

export interface LoginCredentials {
  username: string
  password: string
}

function isUserRole(value: unknown): value is UserRole {
  return value === 'USER' || value === 'ADMIN'
}

function isUserRoles(value: unknown): value is UserRole[] {
  return Array.isArray(value) && value.every(isUserRole) && new Set(value).size === value.length
}

export async function getCurrentUser(signal?: AbortSignal): Promise<CurrentUser> {
  const payload = await httpJson<unknown>('/api/auth/me', {
    cache: 'no-store',
    signal,
  })

  if (
    typeof payload !== 'object' ||
    payload === null ||
    Array.isArray(payload) ||
    !('username' in payload) ||
    typeof payload.username !== 'string' ||
    payload.username.trim().length === 0 ||
    !('roles' in payload) ||
    !isUserRoles(payload.roles)
  ) {
    throw new TypeError('Invalid current user response')
  }

  return {
    username: payload.username,
    roles: payload.roles,
  }
}

export async function login(credentials: LoginCredentials, signal?: AbortSignal): Promise<void> {
  const headers = await fetchCsrfHeaders(signal)

  const body = new URLSearchParams({
    username: credentials.username,
    password: credentials.password,
  })

  await httpVoid('/api/auth/login', {
    method: 'POST',
    body,
    headers,
    signal,
  })
}

export async function logout(signal?: AbortSignal): Promise<void> {
  const headers = await fetchCsrfHeaders(signal)

  await httpVoid('/api/auth/logout', {
    method: 'POST',
    headers,
    signal,
  })
}
