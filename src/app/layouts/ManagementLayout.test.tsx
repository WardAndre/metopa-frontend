import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import ThemeProvider from '../providers/ThemeProvider'
import ManagementLayout from './ManagementLayout'
import styles from './ManagementLayout.module.css'
import type { AuthState } from '../../features/auth/authContext'
import AuthContextFixture from '../../test/AuthContextFixture'

function renderLayout(initialPath = '/studio', state?: AuthState) {
  return render(
    <AuthContextFixture state={state}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/" element={<h1>Home content</h1>} />

          <Route element={<ManagementLayout section="studio" />}>
            <Route path="studio" element={<h1>Studio content</h1>} />
            <Route path="studio/works/example" element={<h1>Work content</h1>} />
          </Route>

          <Route element={<ManagementLayout section="moderation" />}>
            <Route path="admin/moderation" element={<h1>Moderation content</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContextFixture>,
    { wrapper: ThemeProvider },
  )
}

describe('ManagementLayout', () => {
  afterEach(() => {
    window.localStorage.clear()
  })

  it('renders the shared header and management navigation', () => {
    renderLayout()

    const header = screen.getByRole('banner')
    const navigation = screen.getByRole('navigation', {
      name: 'Navegação de gerenciamento',
    })

    expect(within(header).getByText('Metopa')).toBeInTheDocument()

    expect(within(header).getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute(
      'href',
      '/',
    )

    expect(within(navigation).getByRole('link', { name: 'Studio' })).toHaveAttribute(
      'href',
      '/studio',
    )

    expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

    expect(within(header).getByRole('link', { name: 'Entrar' })).toHaveAttribute('href', '/login')

    expect(within(header).queryByRole('link', { name: 'Cadastrar' })).not.toBeInTheDocument()

    expect(within(navigation).queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
  })

  it('renders the matched child route inside the main content', () => {
    renderLayout('/studio/works/example')

    expect(
      within(screen.getByRole('main')).getByRole('heading', {
        name: 'Work content',
      }),
    ).toBeInTheDocument()
  })

  it('keeps the studio section highlighted on nested routes without marking it as the current page', () => {
    renderLayout('/studio/works/example')

    const studioLink = screen.getByRole('link', { name: 'Studio' })

    expect(studioLink).toHaveClass(styles.sectionActive)
    expect(studioLink).not.toHaveAttribute('aria-current')
  })

  it('navigates back to the home route', async () => {
    const user = userEvent.setup()

    renderLayout()

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Home content' })).toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
    ).not.toBeInTheDocument()
  })

  it('displays authentication controls for an authenticated user', () => {
    renderLayout('/studio', {
      status: 'authenticated',
      user: {
        username: 'reader',
        roles: ['USER'],
      },
    })

    const header = screen.getByRole('banner')
    const navigation = screen.getByRole('navigation', {
      name: 'Navegação de gerenciamento',
    })

    expect(within(header).getByText('reader')).toBeInTheDocument()
    expect(within(header).getByRole('button', { name: 'Sair' })).toBeInTheDocument()

    expect(within(header).queryByRole('link', { name: 'Entrar' })).not.toBeInTheDocument()

    expect(within(navigation).queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
  })

  it('allows an administrator to navigate from the studio to moderation', async () => {
    const user = userEvent.setup()

    renderLayout('/studio', {
      status: 'authenticated',
      user: {
        username: 'moderator',
        roles: ['USER', 'ADMIN'],
      },
    })

    const navigation = screen.getByRole('navigation', {
      name: 'Navegação de gerenciamento',
    })

    const studioLink = within(navigation).getByRole('link', {
      name: 'Studio',
    })

    const moderationLink = within(navigation).getByRole('link', {
      name: 'Moderação',
    })

    expect(studioLink).toHaveAttribute('aria-current', 'page')
    expect(moderationLink).toHaveAttribute('href', '/admin/moderation')
    expect(moderationLink).not.toHaveAttribute('aria-current')

    await user.click(moderationLink)

    expect(await screen.findByRole('heading', { name: 'Moderation content' })).toBeInTheDocument()

    const moderationNavigation = screen.getByRole('navigation', {
      name: 'Navegação de gerenciamento',
    })

    expect(within(moderationNavigation).getByRole('link', { name: 'Moderação' })).toHaveAttribute(
      'aria-current',
      'page',
    )

    expect(
      within(moderationNavigation).queryByRole('link', { name: 'Studio' }),
    ).not.toBeInTheDocument()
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
      renderLayout('/studio', state)

      expect(screen.queryByRole('link', { name: 'Moderação' })).not.toBeInTheDocument()
    },
  )
})
