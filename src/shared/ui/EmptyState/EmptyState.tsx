import Button from '../Button/Button'
import styles from '../InterfaceState.module.css'

type EmptyStateProps = {
  title?: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export default function EmptyState({
  title = 'Nenhum conteúdo encontrado',
  message,
  action,
}: EmptyStateProps) {
  return (
    <div className={styles.state}>
      <h2 className={styles.title}>{title}</h2>

      <p className={styles.message} role="status">
        {message}
      </p>

      {action && (
        <Button variant="secondary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
