import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import styles from '../FormControl.module.css'

type SelectProps = ComponentPropsWithRef<'select'> & {
  label: string
  children: ReactNode
  description?: string
  error?: string
}

export default function Select({
  id,
  label,
  children,
  description,
  error,
  required = false,
  className,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const descriptionId = `${selectId}-description`
  const errorId = `${selectId}-error`

  const describedBy = [
    ariaDescribedBy,
    description ? descriptionId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(' ')

  const controlClassName = [styles.control, className].filter(Boolean).join(' ')

  return (
    <div className={styles.field}>
      <label htmlFor={selectId} className={styles.label}>
        {label}
        {required && <span aria-hidden="true"> (obrigatório)</span>}
      </label>

      <select
        {...props}
        id={selectId}
        required={required}
        className={controlClassName}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : ariaInvalid}
      >
        {children}
      </select>

      {description && (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      )}

      {error && (
        <p id={errorId} className={styles.error}>
          Erro: {error}
        </p>
      )}
    </div>
  )
}
