import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRouter from './AppRouter'

function renderRouter(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
  )
}

describe('AppRouter', () => {
  describe('main routes', () => {
    it.each([
      ['/', 'Metopa'],
      ['/works/example-work', 'Detalhes da obra'],
      ['/login', 'Entrar'],
      ['/register', 'Cadastro'],
      ['/library', 'Minha biblioteca'],
    ])('renders %s within the main layout', (path, heading) => {
      renderRouter(path)

      expect(screen.getByRole('banner')).toBeInTheDocument()

      expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

      expect(
        within(screen.getByRole('main')).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
      ).not.toBeInTheDocument()
    })
  })

  describe('reader routes', () => {
    it.each([
      ['/works/example-work/read/example-installment', 'Leitor'],
      ['/studio/works/example-work/installments/example-installment/preview', 'Pré-visualização'],
    ])('renders %s within the reader layout', (path, heading) => {
      renderRouter(path)

      expect(
        within(screen.getByRole('main')).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(screen.queryByRole('banner')).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação principal' }),
      ).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação de gerenciamento' }),
      ).not.toBeInTheDocument()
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

      expect(screen.getByRole('banner')).toBeInTheDocument()

      const navigation = screen.getByRole('navigation', {
        name: 'Navegação de gerenciamento',
      })

      expect(
        within(screen.getByRole('main')).getByRole('heading', {
          level: 1,
          name: heading,
        }),
      ).toBeInTheDocument()

      expect(within(navigation).getByRole('link', { name: section })).toHaveAttribute(
        'aria-current',
        'page',
      )

      const otherSection = section === 'Studio' ? 'Moderação' : 'Studio'

      expect(within(navigation).queryByRole('link', { name: otherSection })).not.toBeInTheDocument()

      expect(
        screen.queryByRole('navigation', { name: 'Navegação principal' }),
      ).not.toBeInTheDocument()
    })
  })

  describe('unknown routes', () => {
    it.each(['/unknown', '/studio/unknown'])('renders the not found page for %s', (path) => {
      renderRouter(path)

      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Página não encontrada',
        }),
      ).toBeInTheDocument()

      expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()

      expect(screen.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/')
    })
  })

  it('supports navigation between the main and management layouts', async () => {
    const user = userEvent.setup()

    renderRouter('/')

    await user.click(screen.getByRole('link', { name: 'Biblioteca' }))

    expect(await screen.findByRole('heading', { name: 'Minha biblioteca' })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Studio' }))

    expect(await screen.findByRole('heading', { name: 'Creator Studio' })).toBeInTheDocument()

    expect(
      screen.queryByRole('navigation', { name: 'Navegação principal' }),
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Voltar ao início' }))

    expect(await screen.findByRole('heading', { name: 'Metopa' })).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()
  })
})
