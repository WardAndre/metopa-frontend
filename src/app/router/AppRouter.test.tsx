import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import ThemeProvider from '../providers/ThemeProvider'
import AppRouter from './AppRouter'
import type { ReactNode } from 'react'
import { AuthContext } from '../../features/auth/authContext'

function RouterProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthContext.Provider
        value={{
          state: {
            status: 'unauthenticated',
          },
          operation: 'idle',
          login: async () => undefined,
          logout: async () => undefined,
        }}
      >
        {children}
      </AuthContext.Provider>
    </ThemeProvider>
  )
}

function renderRouter(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
    { wrapper: RouterProviders },
  )
}

function SearchParametersProbe() {
  const { search } = useLocation()

  return <output aria-label="Current search parameters">{search}</output>
}

describe('AppRouter', () => {
  afterEach(() => {
    window.localStorage.clear()
  })

  describe('main routes', () => {
    it.each([
      ['/', 'Metopa'],
      ['/works/example-work', 'Detalhes da obra'],
      ['/login', 'Entrar'],
      ['/register', 'Cadastro'],
      ['/library', 'Minha biblioteca'],
    ])('renders %s within the main layout', (path, heading) => {
      renderRouter(path)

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

  describe('reader routes', () => {
    it.each([
      ['/works/example-work/read/example-installment', 'Leitor'],
      ['/studio/works/example-work/installments/example-installment/preview', 'Pré-visualização'],
    ])('renders %s within the reader layout', (path, heading) => {
      renderRouter(path)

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
      renderRouter(path)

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

    renderRouter('/')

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

        renderRouter(path)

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
})
