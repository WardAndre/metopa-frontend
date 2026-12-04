import { Link, NavLink, Outlet } from 'react-router'
import styles from './ManagementLayout.module.css'

type ManagementSection = 'studio' | 'moderation'

type ManagementLayoutProps = {
  section: ManagementSection
}

export default function ManagementLayout({ section }: ManagementLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className={styles.brand}>Metopa</span>

        <Link to="/">Voltar ao início</Link>
      </header>

      <div className={styles.workspace}>
        <nav aria-label="Navegação de gerenciamento" className={styles.navigation}>
          <p className={styles.navigationTitle}>Gerenciamento</p>

          {section === 'studio' ? (
            <NavLink to="/studio">Studio</NavLink>
          ) : (
            <NavLink to="/admin/moderation">Moderação</NavLink>
          )}
        </nav>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
