import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = ComponentPropsWithRef<'button'> & {
  children: ReactNode
  variant?: ButtonVariant
  isLoading?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  type = 'button',
  disabled = false,
  className,
  ...props
}: ButtonProps) {
  const buttonClassName = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  return (
    <button
      {...props}
      type={type}
      className={buttonClassName}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
    >
      {children}
      {isLoading && <span> (Carregando…)</span>}
    </button>
  )
}
