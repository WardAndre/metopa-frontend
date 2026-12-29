import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ThemeProvider from '../providers/ThemeProvider'
import AppRouter from './AppRouter'
import type { ReactNode } from 'react'
import AuthContextFixture from '../../test/AuthContextFixture'
import { registerUser } from '../../features/auth/api/registrationApi'
import type { AuthState } from '../../features/auth/authContext'

vi.mock('../../features/auth/api/registrationApi', () => ({
  registerUser: vi.fn(),
}))

const unauthenticatedState: AuthState = {
  status: 'unauthenticated',
}

const authenticatedState: AuthState = {
  status: 'authenticated',
  user: {
    username: 'reader',
    roles: ['USER'],
  },
}

const administrativeState: AuthState = {
  status: 'authenticated',
  user: {
    username: 'moderator',
    roles: ['USER', 'ADMIN'],
  },
}

function RouterProviders({
  children,
  state = unauthenticatedState,
}: {
  children: ReactNode
  state?: AuthState
}) {
  return (
    <ThemeProvider>
      <AuthContextFixture state={state}>{children}</AuthContextFixture>
    </ThemeProvider>
  )
}

function renderRouter(initialPath: string, state: AuthState = unauthenticatedState) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
    {
      wrapper: ({ children }) => <RouterProviders state={state}>{children}</RouterProviders>,
    },
  )
}

function SearchParametersProbe() {
  const { search } = useLocation()

  return <output aria-label="Current search parameters">{search}</output>
}

function CurrentPathnameProbe() {
  const { pathname } = useLocation()

  return <output aria-label="Current pathname">{pathname}</output>
}

function AdministrativeRouter({ state }: { state: AuthState }) {
  return (
    <RouterProviders state={state}>
      <MemoryRouter initialEntries={['/admin/moderation']}>
        <CurrentPathnameProbe />

        <AppRouter />
      </MemoryRouter>
    </RouterProviders>
  )
}

describe('AppRouter', () => {
  afterEach(() => {
    window.localStorage.clear()
    vi.mocked(registerUser).mockReset()
  })

  describe('main routes', () => {
    it.each([
      ['/', 'Metopa'],
      ['/works/example-work', 'Detalhes da obra'],
      ['/login', 'Entrar'],
      ['/register', 'Criar conta'],
      ['/library', 'Minha biblioteca'],
    ])('renders %s within the main layout', (path, heading) => {
      renderRouter(path, path === '/library' ? authenticatedState : unauthenticatedState)

      const header = screen.getByRole('banner')

      expect(header).toBeInTheDocument()

      expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

      expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

      const main = screen.getByRole('main')

      expect(
        within(main).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(main).toHaveAttribute('id', 'main-content')
      expect(main).toHaveAttribute('tabindex', '-1')

      expect(
        screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
      ).not.toBeInTheDocument()

      expect(document.title).toBe(heading === 'Metopa' ? 'Metopa' : `${heading} | Metopa`)
    })
  })

  describe('registration and login navigation', () => {
    it('renders the functional registration form within the main layout', () => {
      renderRouter('/register')

      const main = screen.getByRole('main')

      expect(within(main).getByRole('form', { name: 'Criar conta' })).toBeInTheDocument()

      expect(within(main).getByLabelText(/^Nome de usuário/)).toBeInTheDocument()
      expect(within(main).getByLabelText(/^E-mail/)).toBeInTheDocument()
      expect(within(main).getByLabelText(/^Nome de exibição/)).toBeInTheDocument()
      expect(within(main).getByLabelText(/^Senha/)).toBeInTheDocument()
      expect(within(main).getByLabelText(/^Confirme a senha/)).toBeInTheDocument()

      expect(within(main).getByRole('button', { name: 'Criar conta' })).toBeInTheDocument()

      expect(document.title).toBe('Criar conta | Metopa')
    })

    it('supports navigation between the home, registration and login pages', async () => {
      const user = userEvent.setup()

      renderRouter('/')

      await user.click(screen.getByRole('link', { name: 'Cadastrar' }))

      expect(
        await screen.findByRole('heading', { name: 'Criar conta', level: 1 }),
      ).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()

      expect(screen.getByRole('link', { name: 'Cadastrar' })).toHaveAttribute(
        'aria-current',
        'page',
      )

      await user.click(
        within(screen.getByRole('main')).getByRole('link', { name: 'Já tenho uma conta' }),
      )

      expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()

      expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('aria-current', 'page')

      await user.click(
        within(screen.getByRole('main')).getByRole('link', { name: 'Criar uma conta' }),
      )

      expect(
        await screen.findByRole('heading', { name: 'Criar conta', level: 1 }),
      ).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
    })

    it('navigates to login with a registration confirmation while preserving the unauthenticated state', async () => {
      const user = userEvent.setup()

      vi.mocked(registerUser).mockResolvedValueOnce({
        id: '550e8400-e29b-41d4-a716-446655440000',
      })

      renderRouter('/register')

      const main = screen.getByRole('main')

      fireEvent.change(within(main).getByLabelText(/^Nome de usuário/), {
        target: { value: 'reader' },
      })

      fireEvent.change(within(main).getByLabelText(/^E-mail/), {
        target: { value: 'reader@example.com' },
      })

      fireEvent.change(within(main).getByLabelText(/^Nome de exibição/), {
        target: { value: 'Metopa Reader' },
      })

      fireEvent.change(within(main).getByLabelText(/^Senha/), {
        target: { value: 'StrongPassword123!' },
      })

      fireEvent.change(within(main).getByLabelText(/^Confirme a senha/), {
        target: { value: 'StrongPassword123!' },
      })

      await user.click(within(main).getByRole('button', { name: 'Criar conta' }))

      expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

      expect(within(screen.getByRole('main')).getByRole('status')).toHaveTextContent(
        'Conta criada com sucesso. Entre para continuar.',
      )

      expect(
        within(screen.getByRole('main')).getByRole('form', { name: 'Entrar' }),
      ).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
      expect(screen.getByRole('link', { name: 'Entrar' })).toHaveAttribute('aria-current', 'page')
      expect(screen.queryByRole('button', { name: 'Sair' })).not.toBeInTheDocument()

      expect(registerUser).toHaveBeenCalledExactlyOnceWith(
        {
          username: 'reader',
          email: 'reader@example.com',
          displayName: 'Metopa Reader',
          password: 'StrongPassword123!',
        },
        expect.any(AbortSignal),
      )

      await user.click(
        within(screen.getByRole('main')).getByRole('link', { name: 'Criar uma conta' }),
      )

      await user.click(
        within(screen.getByRole('main')).getByRole('link', { name: 'Já tenho uma conta' }),
      )

      expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

      expect(
        screen.queryByText('Conta criada com sucesso. Entre para continuar.'),
      ).not.toBeInTheDocument()
    })

    it('does not display a registration confirmation when login is accessed directly', () => {
      renderRouter('/login')

      expect(
        screen.queryByText('Conta criada com sucesso. Entre para continuar.'),
      ).not.toBeInTheDocument()
    })

    it.each([{ registrationSucceeded: false }, { registrationSucceeded: 'true' }, {}, null])(
      'ignores unexpected registration navigation state: %j',
      (navigationState) => {
        render(
          <MemoryRouter
            initialEntries={[
              {
                pathname: '/login',
                state: navigationState,
              },
            ]}
          >
            <AppRouter />
          </MemoryRouter>,
          { wrapper: RouterProviders },
        )

        expect(screen.getByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

        expect(
          screen.queryByText('Conta criada com sucesso. Entre para continuar.'),
        ).not.toBeInTheDocument()
      },
    )
  })

  describe('reader routes', () => {
    it.each([
      ['/works/example-work/read/example-installment', 'Leitor'],
      ['/studio/works/example-work/installments/example-installment/preview', 'Pré-visualização'],
    ])('renders %s within the reader layout', (path, heading) => {
      renderRouter(path, path.startsWith('/studio/') ? authenticatedState : unauthenticatedState)

      const main = screen.getByRole('main')

      expect(
        within(main).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(main).toHaveAttribute('id', 'main-content')
      expect(main).toHaveAttribute('tabindex', '-1')

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação principal' }),
      ).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
      ).not.toBeInTheDocument()

      expect(screen.queryByRole('combobox', { name: 'Tema' })).not.toBeInTheDocument()

      expect(screen.queryByRole('link', { name: 'Ir para o conteúdo' })).not.toBeInTheDocument()

      expect(document.title).toBe(`${heading} | Metopa`)
    })
  })

  describe('management routes', () => {
    it.each([
      ['/studio', 'Creator Studio', 'Studio'],
      ['/studio/works/new', 'Criar obra', 'Studio'],
      ['/studio/works/example-work', 'Gerenciar obra', 'Studio'],
      ['/studio/works/example-work/edit', 'Editar obra', 'Studio'],
      [
        '/studio/works/example-work/installments/example-installment',
        'Editar publicação',
        'Studio',
      ],
      ['/admin/moderation', 'Moderação', 'Moderação'],
    ])('renders %s within the management layout', (path, heading, section) => {
      renderRouter(path, path === '/admin/moderation' ? administrativeState : authenticatedState)

      const header = screen.getByRole('banner')

      expect(header).toBeInTheDocument()

      expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

      const navigation = screen.getByRole('navigation', {
        name: 'Navegação de gerenciamento',
      })

      const main = screen.getByRole('main')

      expect(
        within(main).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(main).toHaveAttribute('id', 'main-content')
      expect(main).toHaveAttribute('tabindex', '-1')

      const sectionLink = within(navigation).getByRole('link', {
        name: section,
      })

      if (path === '/studio' || path === '/admin/moderation') {
        expect(sectionLink).toHaveAttribute('aria-current', 'page')
      } else {
        expect(sectionLink).not.toHaveAttribute('aria-current')
      }

      const otherSection = section === 'Studio' ? 'Moderação' : 'Studio'

      expect(within(navigation).queryByRole('link', { name: otherSection })).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação principal' }),
      ).not.toBeInTheDocument()

      expect(document.title).toBe(`${heading} | Metopa`)
    })
  })

  describe('administrative authorization', () => {
    const unauthorizedStates: {
      name: string
      state: AuthState
    }[] = [
      {
        name: 'a regular authenticated user',
        state: authenticatedState,
      },
      {
        name: 'an authenticated user without effective roles',
        state: {
          status: 'authenticated',
          user: {
            username: 'reader',
            roles: [],
          },
        },
      },
    ]

    it.each(unauthorizedStates)('denies administrative access to $name', ({ state }) => {
      render(<AdministrativeRouter state={state} />)

      const main = screen.getByRole('main')

      expect(
        within(main).getByRole('heading', {
          name: 'Acesso negado',
          level: 1,
        }),
      ).toBeInTheDocument()

      expect(within(main).getByRole('link', { name: 'Voltar ao início' })).toBeInTheDocument()

      expect(
        screen.queryByRole('heading', {
          name: 'Moderação',
          level: 1,
        }),
      ).not.toBeInTheDocument()

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', {
          name: 'Navegação de gerenciamento',
        }),
      ).not.toBeInTheDocument()

      expect(screen.getAllByRole('main')).toHaveLength(1)
      expect(main).toHaveFocus()

      expect(screen.getByLabelText('Current pathname')).toHaveTextContent(/^\/admin\/moderation$/)

      expect(document.title).toBe('Acesso negado | Metopa')
    })

    it('verifies authentication before evaluating administrative authorization', () => {
      renderRouter('/admin/moderation', { status: 'checking' })

      expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')

      expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()

      expect(screen.queryByRole('heading', { name: 'Moderação' })).not.toBeInTheDocument()

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    })

    it('updates administrative access when effective roles change without navigation', () => {
      const { rerender } = render(<AdministrativeRouter state={administrativeState} />)

      expect(screen.getByRole('heading', { name: 'Moderação', level: 1 })).toBeInTheDocument()

      expect(document.title).toBe('Moderação | Metopa')

      rerender(<AdministrativeRouter state={authenticatedState} />)

      expect(screen.getByRole('heading', { name: 'Acesso negado', level: 1 })).toBeInTheDocument()

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()
      expect(screen.getByRole('main')).toHaveFocus()
      expect(document.title).toBe('Acesso negado | Metopa')

      expect(screen.getByLabelText('Current pathname')).toHaveTextContent(/^\/admin\/moderation$/)

      rerender(<AdministrativeRouter state={administrativeState} />)

      expect(screen.getByRole('heading', { name: 'Moderação', level: 1 })).toBeInTheDocument()

      expect(screen.queryByRole('heading', { name: 'Acesso negado' })).not.toBeInTheDocument()

      expect(
        screen.getByRole('navigation', {
          name: 'Navegação de gerenciamento',
        }),
      ).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
      expect(document.title).toBe('Moderação | Metopa')

      expect(screen.getByLabelText('Current pathname')).toHaveTextContent(/^\/admin\/moderation$/)
    })

    it('allows returning to the home page without losing authentication after access is denied', async () => {
      const user = userEvent.setup()

      renderRouter('/admin/moderation', authenticatedState)

      await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

      expect(await screen.findByRole('heading', { name: 'Metopa', level: 1 })).toBeInTheDocument()

      expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

      expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
      expect(document.title).toBe('Metopa')
    })

    it.each(['/', '/studio'])(
      'allows an administrator to navigate to moderation from %s',
      async (path) => {
        const user = userEvent.setup()

        renderRouter(path, administrativeState)

        const moderationLink = screen.getByRole('link', {
          name: 'Moderação',
        })

        expect(moderationLink).toHaveAttribute('href', '/admin/moderation')

        await user.click(moderationLink)

        expect(
          await screen.findByRole('heading', {
            name: 'Moderação',
            level: 1,
          }),
        ).toBeInTheDocument()

        const navigation = screen.getByRole('navigation', {
          name: 'Navegação de gerenciamento',
        })

        expect(within(navigation).getByRole('link', { name: 'Moderação' })).toHaveAttribute(
          'aria-current',
          'page',
        )

        expect(screen.getByRole('main')).toHaveFocus()

        expect(document.title).toBe('Moderação | Metopa')

        expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
      },
    )
  })

  describe('unknown routes', () => {
    it.each(['/unknown', '/studio/unknown'])('renders the not found page for %s', (path) => {
      renderRouter(path)

      const header = screen.getByRole('banner')
      const main = screen.getByRole('main')

      expect(
        within(main).getByRole('heading', {
          level: 1,
          name: 'Página não encontrada',
        }),
      ).toBeInTheDocument()

      expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

      expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()

      expect(within(main).getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute(
        'href',
        '/',
      )

      expect(document.title).toBe('Página não encontrada | Metopa')
    })
  })

  it('supports navigation and transfers focus between the main and management layouts', async () => {
    const user = userEvent.setup()

    renderRouter('/', authenticatedState)

    await user.click(screen.getByRole('link', { name: 'Biblioteca' }))

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe('Minha biblioteca | Metopa')

    await user.click(screen.getByRole('link', { name: 'Studio' }))

    expect(await screen.findByRole('heading', { name: 'Creator Studio' })).toBeInTheDocument()

    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe('Creator Studio | Metopa')

    expect(
      screen.queryByRole('navigation', { name: 'Navegação principal' }),
    ).not.toBeInTheDocument()

    expect(
      screen.getByRole('navigation', { name: 'Navegação de gerenciamento' }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe('Metopa')

    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
    ).not.toBeInTheDocument()
  })

  describe('keyboard accessibility', () => {
    it.each(['/', '/studio', '/admin/moderation'])(
      'supports skipping to the main content on %s',
      async (path) => {
        const user = userEvent.setup()

        renderRouter(path, path === '/admin/moderation' ? administrativeState : authenticatedState)

        const skipLink = screen.getByRole('link', {
          name: 'Ir para o conteúdo',
        })

        const main = screen.getByRole('main')

        expect(skipLink).toHaveAttribute('href', '#main-content')
        expect(main).not.toHaveFocus()

        await user.tab()

        expect(skipLink).toHaveFocus()

        await user.keyboard('{Enter}')

        expect(main).toHaveAttribute('id', 'main-content')
        expect(main).toHaveAttribute('tabindex', '-1')
        expect(main).toHaveFocus()
      },
    )

    it('preserves focus when only the search parameters change', async () => {
      const user = userEvent.setup()

      render(
        <MemoryRouter initialEntries={['/?page=0']}>
          <Link to="/?page=1">Change page parameter</Link>
          <SearchParametersProbe />
          <AppRouter />
        </MemoryRouter>,
        { wrapper: RouterProviders },
      )

      const link = screen.getByRole('link', {
        name: 'Change page parameter',
      })

      const searchParameters = screen.getByLabelText('Current search parameters')

      expect(searchParameters).toHaveTextContent('?page=0')

      await user.click(link)

      expect(await screen.findByText('?page=1')).toBeInTheDocument()
      expect(searchParameters).toHaveTextContent('?page=1')

      expect(link).toHaveFocus()
      expect(screen.getByRole('main')).not.toHaveFocus()
      expect(document.title).toBe('Metopa')
    })

    it('supports keyboard navigation back to the home route from the not found page', async () => {
      const user = userEvent.setup()

      renderRouter('/unknown')

      const main = screen.getByRole('main')

      const homeLink = within(main).getByRole('link', {
        name: 'Voltar ao início',
      })

      homeLink.focus()

      expect(homeLink).toHaveFocus()

      await user.keyboard('{Enter}')

      expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

      expect(screen.getByRole('main')).toHaveFocus()
      expect(document.title).toBe('Metopa')
    })

    it('renders the functional login form within the main layout', () => {
      renderRouter('/login')

      const main = screen.getByRole('main')

      expect(within(main).getByRole('form', { name: 'Entrar' })).toBeInTheDocument()

      expect(within(main).getByRole('textbox', { name: 'Nome de usuário' })).toBeInTheDocument()

      expect(within(main).getByLabelText(/^Senha/)).toBeInTheDocument()

      expect(within(main).getByRole('button', { name: 'Entrar' })).toBeInTheDocument()

      expect(document.title).toBe('Entrar | Metopa')
    })
  })

  describe('protected routes', () => {
    it.each([
      ['/library', 'Minha biblioteca'],
      ['/studio', 'Creator Studio'],
      ['/studio/works/new', 'Criar obra'],
      ['/studio/works/example-work', 'Gerenciar obra'],
      ['/studio/works/example-work/edit', 'Editar obra'],
      ['/studio/works/example-work/installments/example-installment', 'Editar publicação'],
      ['/studio/works/example-work/installments/example-installment/preview', 'Pré-visualização'],
      ['/admin/moderation', 'Moderação'],
    ])('redirects unauthenticated access to %s to login', async (path, heading) => {
      renderRouter(path)

      expect(await screen.findByRole('heading', { name: 'Entrar', level: 1 })).toBeInTheDocument()

      expect(screen.queryByRole('heading', { name: heading, level: 1 })).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', {
          name: 'Navegação de gerenciamento',
        }),
      ).not.toBeInTheDocument()

      expect(document.title).toBe('Entrar | Metopa')
    })

    it.each(['/library', '/studio'])(
      'does not mount the protected layout while verifying identity on %s',
      (path) => {
        renderRouter(path, { status: 'checking' })

        expect(screen.getByRole('status')).toHaveTextContent('Verificando sessão…')

        expect(screen.queryByRole('banner')).not.toBeInTheDocument()

        expect(screen.getAllByRole('main')).toHaveLength(1)

        expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()
      },
    )

    it.each([
      '/studio/works/example-work/installments/example-installment/preview',
      '/admin/moderation',
    ])('provides session recovery for an indeterminate identity on %s', (path) => {
      renderRouter(path, {
        status: 'error',
        error: new Error('Session verification failed'),
      })

      expect(
        screen.getByRole('heading', {
          name: 'Não foi possível verificar a sessão',
        }),
      ).toBeInTheDocument()

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()

      expect(screen.getAllByRole('main')).toHaveLength(1)

      expect(screen.queryByRole('heading', { name: 'Entrar' })).not.toBeInTheDocument()
    })
  })

  describe('public access independently of session verification', () => {
    it('preserves public work details while identity is being verified', () => {
      renderRouter('/works/example-work', {
        status: 'checking',
      })

      expect(screen.getByRole('heading', { name: 'Detalhes da obra' })).toBeInTheDocument()
    })

    it('preserves public reading when session verification fails', () => {
      renderRouter('/works/example-work/read/example-installment', {
        status: 'error',
        error: new Error('Session verification failed'),
      })

      expect(screen.getByRole('heading', { name: 'Leitor' })).toBeInTheDocument()
    })
  })
})
