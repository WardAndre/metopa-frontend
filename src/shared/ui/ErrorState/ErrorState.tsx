import Button from '../Button/Button'
import styles from '../InterfaceState.module.css'

type ErrorStateProps = {
  title?: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}

export default function ErrorState({
  title = 'Não foi possível concluir a operação',
  message,
  action,
}: ErrorStateProps) {
  return (
    <div className={styles.state}>
      <h2 className={styles.title}>{title}</h2>

      <p className={styles.message} role="alert">
        {message}
      </p>

      {action && <Button onClick={action.onClick}>{action.label}</Button>}
    </div>
  )
}
