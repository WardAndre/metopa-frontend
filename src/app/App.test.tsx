import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

async function renderApp(): Promise<void> {
  await act(async () => {
    render(<App />)
  })
}

describe('App', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)

    fetchMock.mockResolvedValue(new Response(null, { status: 401 }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    window.localStorage.clear()
    window.history.replaceState(null, '', '/')
  })

  it('renders the Metopa heading', async () => {
    await renderApp()

    expect(screen.getByRole('heading', { level: 1, name: 'Metopa' })).toBeInTheDocument()
  })

  it('renders the platform description', async () => {
    await renderApp()

    expect(
      screen.getByText('Plataforma de publicação e leitura de narrativas visuais.'),
    ).toBeInTheDocument()
  })

  it('initializes the authentication session when the application mounts', async () => {
    await renderApp()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/auth/me',
      expect.objectContaining({
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        redirect: 'error',
        signal: expect.any(AbortSignal),
      }),
    )
  })

  it('keeps the public application available when session initialization fails', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }))

    await renderApp()

    expect(screen.getByRole('heading', { level: 1, name: 'Metopa' })).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('preserves the selected theme and session initialization when navigating between layouts', async () => {
    window.localStorage.setItem('metopa.theme', 'system')

    const user = userEvent.setup()

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ username: 'reader', roles: ['USER'] }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    )

    await renderApp()

    const themeSelector = screen.getByRole('combobox', { name: 'Tema' })

    expect(themeSelector).toHaveValue('system')
    expect(fetchMock).toHaveBeenCalledTimes(1)

    await user.selectOptions(themeSelector, 'dark')

    expect(themeSelector).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')

    await user.click(screen.getByRole('link', { name: 'Studio' }))

    expect(
      await screen.findByRole('heading', { name: 'Creator Studio', level: 1 }),
    ).toBeInTheDocument()

    expect(screen.getByRole('combobox', { name: 'Tema' })).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Metopa', level: 1 })).toBeInTheDocument()

    expect(screen.getByRole('combobox', { name: 'Tema' })).toHaveValue('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(window.localStorage.getItem('metopa.theme')).toBe('dark')

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('integrates the authenticated header with the session logout API', async () => {
    const user = userEvent.setup()

    fetchMock
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ username: 'reader', roles: ['USER'] }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            headerName: 'X-CSRF-TOKEN',
            token: 'example-csrf-token',
          }),
          {
            status: 200,
            headers: {
              'Content-Type': 'application/json',
            },
          },
        ),
      )
      .mockResolvedValueOnce(new Response(null, { status: 200 }))

    await renderApp()

    expect(screen.getByText('reader')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Sair' }))

    expect(await screen.findByRole('link', { name: 'Entrar' })).toBeInTheDocument()
    expect(screen.queryByText('reader')).not.toBeInTheDocument()

    expect(fetchMock.mock.calls.map(([path]) => path)).toEqual([
      '/api/auth/me',
      '/api/auth/csrf',
      '/api/auth/logout',
    ])
  })
})
