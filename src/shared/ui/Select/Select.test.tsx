import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import Select from './Select'

describe('Select', () => {
  it('renders an accessible selection control with options', () => {
    render(
      <Select label="Categoria">
        <option value="">Todas</option>
        <option value="a">Categoria A</option>
      </Select>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    expect(select).toBeEnabled()
    expect(select).not.toHaveAttribute('aria-invalid')
    expect(select).not.toHaveAttribute('aria-describedby')
    expect(screen.getAllByRole('option')).toHaveLength(2)
  })

  it('generates unique identifiers for different selects', () => {
    render(
      <>
        <Select label="Categoria">
          <option value="">Todas</option>
        </Select>

        <Select label="Ordenação">
          <option value="title">Título</option>
        </Select>
      </>,
    )

    const category = screen.getByLabelText('Categoria')
    const sorting = screen.getByLabelText('Ordenação')

    expect(category.id).not.toBe('')
    expect(sorting.id).not.toBe('')
    expect(category.id).not.toBe(sorting.id)
  })

  it('supports explicit identifiers and native refs', () => {
    const ref = createRef<HTMLSelectElement>()

    render(
      <Select id="category" label="Categoria" ref={ref}>
        <option value="">Todas</option>
      </Select>,
    )

    const select = screen.getByLabelText('Categoria')

    expect(select).toHaveAttribute('id', 'category')
    expect(ref.current).toBe(select)
  })

  it('associates descriptions and errors with the select', () => {
    render(
      <>
        <p id="external-help">Informação adicional.</p>

        <Select
          id="category"
          label="Categoria"
          description="Selecione uma categoria."
          error="Categoria obrigatória."
          aria-describedby="external-help"
        >
          <option value="">Selecione</option>
        </Select>
      </>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    expect(select).toHaveAttribute('aria-invalid', 'true')
    expect(select).toHaveAttribute(
      'aria-describedby',
      'external-help category-description category-error',
    )
    expect(select).toHaveAccessibleDescription(
      'Informação adicional. Selecione uma categoria. Erro: Categoria obrigatória.',
    )
  })

  it('supports required and disabled states', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <Select label="Categoria" required disabled defaultValue="" onChange={onChange}>
        <option value="">Selecione</option>
        <option value="a">Categoria A</option>
      </Select>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    expect(select).toBeRequired()
    expect(select).toBeDisabled()

    await user.selectOptions(select, 'a')

    expect(select).toHaveValue('')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('supports additional native select properties', () => {
    render(
      <Select label="Categoria" name="category" className="custom-select" aria-invalid="true">
        <option value="">Todas</option>
      </Select>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    expect(select).toHaveAttribute('name', 'category')
    expect(select).toHaveAttribute('aria-invalid', 'true')
    expect(select).toHaveClass('custom-select')
  })

  it('supports uncontrolled selection interactions', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <Select label="Categoria" defaultValue="" onChange={onChange}>
        <option value="">Todas</option>
        <option value="a">Categoria A</option>
      </Select>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    await user.selectOptions(select, 'a')

    expect(select).toHaveValue('a')
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('option', { name: 'Categoria A' })).toHaveProperty('selected', true)
  })

  it('supports controlled selection values', () => {
    const onChange = vi.fn()

    const { rerender } = render(
      <Select label="Categoria" value="a" onChange={onChange}>
        <option value="a">Categoria A</option>
        <option value="b">Categoria B</option>
      </Select>,
    )

    const select = screen.getByRole('combobox', {
      name: 'Categoria',
    })

    expect(select).toHaveValue('a')

    rerender(
      <Select label="Categoria" value="b" onChange={onChange}>
        <option value="a">Categoria A</option>
        <option value="b">Categoria B</option>
      </Select>,
    )

    expect(select).toHaveValue('b')
  })
})
