import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import ThemeProvider from '../providers/ThemeProvider'
import MainLayout from './MainLayout'
import type { AuthState } from '../../features/auth/authContext'
import AuthContextFixture from '../../test/AuthContextFixture'

function renderLayout(initialPath = '/', state?: AuthState) {
  return render(
    <AuthContextFixture state={state}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<h1>Home content</h1>} />
            <Route path="example" element={<h1>Example content</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContextFixture>,
    { wrapper: ThemeProvider },
  )
}

describe('MainLayout', () => {
  afterEach(() => {
    window.localStorage.clear()
  })

  it('renders the shared header and navigation', () => {
    renderLayout()

    const header = screen.getByRole('banner')
    const navigation = within(header).getByRole('navigation', {
      name: 'Navegação principal',
    })

    expect(within(header).getByRole('link', { name: 'Metopa' })).toHaveAttribute('href', '/')

    expect(within(navigation).getByRole('link', { name: 'Início' })).toHaveAttribute('href', '/')

    expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

    expect(within(navigation).getByRole('link', { name: 'Entrar' })).toHaveAttribute(
      'href',
      '/login',
    )

    expect(within(navigation).getByRole('link', { name: 'Cadastrar' })).toHaveAttribute(
      'href',
      '/register',
    )

    expect(within(navigation).queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
  })

  it('renders the matched child route inside the main content', () => {
    renderLayout('/example')

    const main = screen.getByRole('main')

    expect(within(main).getByRole('heading', { name: 'Example content' })).toBeInTheDocument()
  })

  it('identifies the active navigation link', () => {
    renderLayout()

    expect(screen.getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page')
  })

  it('navigates to the home route through the main navigation', async () => {
    const user = userEvent.setup()

    renderLayout('/example')

    const homeLink = screen.getByRole('link', { name: 'Início' })

    expect(homeLink).not.toHaveAttribute('aria-current')

    await user.click(homeLink)

    expect(await screen.findByRole('heading', { name: 'Home content' })).toBeInTheDocument()

    expect(homeLink).toHaveAttribute('aria-current', 'page')

    expect(screen.queryByRole('heading', { name: 'Example content' })).not.toBeInTheDocument()
  })

  it('displays authentication controls for an authenticated user', () => {
    renderLayout('/', {
      status: 'authenticated',
      user: {
        username: 'reader',
        roles: ['USER'],
      },
    })

    const navigation = screen.getByRole('navigation', {
      name: 'Navegação principal',
    })

    expect(within(navigation).getByText('reader')).toBeInTheDocument()
    expect(within(navigation).getByRole('button', { name: 'Sair' })).toBeInTheDocument()

    expect(within(navigation).queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()
    expect(within(navigation).queryByRole('link', { name: 'Cadastrar' })).not.toBeInTheDocument()

    expect(within(navigation).queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
  })

  it('displays administrative navigation for an authenticated administrator', () => {
    renderLayout('/', {
      status: 'authenticated',
      user: {
        username: 'moderator',
        roles: ['USER', 'ADMIN'],
      },
    })

    const navigation = screen.getByRole('navigation', {
      name: 'Navegação principal',
    })

    expect(within(navigation).getByRole('link', { name: 'Moderação' })).toHaveAttribute(
      'href',
      '/admin/moderation',
    )
  })

  const unavailableStates: {
    description: string
    state: AuthState
  }[] = [
    {
      description: 'session verification',
      state: { status: 'checking' },
    },
    {
      description: 'an indeterminate session',
      state: {
        status: 'error',
        error: new Error('Session verification failed'),
      },
    },
    {
      description: 'an authenticated session without effective roles',
      state: {
        status: 'authenticated',
        user: {
          username: 'reader',
          roles: [],
        },
      },
    },
  ]

  it.each(unavailableStates)(
    'does not display administrative navigation during $description',
    ({ state }) => {
      renderLayout('/', state)

      expect(screen.queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
    },
  )
})
