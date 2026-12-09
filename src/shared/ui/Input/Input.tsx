import { useId, type ComponentPropsWithRef } from 'react'
import styles from '../FormControl.module.css'

type InputProps = Omit<ComponentPropsWithRef<'input'>, 'children' | 'dangerouslySetInnerHTML'> & {
  label: string
  description?: string
  error?: string
}

export default function Input({
  id,
  label,
  description,
  error,
  type = 'text',
  required = false,
  className,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`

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
      <label htmlFor={inputId} className={styles.label}>
        {label}
        {required && <span aria-hidden="true"> (obrigatório)</span>}
      </label>

      <input
        {...props}
        id={inputId}
        type={type}
        required={required}
        className={controlClassName}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : ariaInvalid}
      />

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
