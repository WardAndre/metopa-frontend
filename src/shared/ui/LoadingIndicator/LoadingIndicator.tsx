import styles from './LoadingIndicator.module.css'

type LoadingIndicatorProps = {
  message?: string
}

export default function LoadingIndicator({ message = 'Carregando…' }: LoadingIndicatorProps) {
  return (
    <div className={styles.indicator} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
