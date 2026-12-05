import styles from './SkipLink.module.css'

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className={styles.skipLink}
      onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}
    >
      Ir para o conteúdo
    </a>
  )
}
