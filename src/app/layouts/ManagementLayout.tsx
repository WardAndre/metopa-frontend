import { Link, NavLink, Outlet, useMatch } from 'react-router'
import AuthControls from '../../features/auth/components/AuthControls'
import ThemeSelector from '../../shared/theme/ThemeSelector'
import SkipLink from './SkipLink'
import styles from './ManagementLayout.module.css'
import { useAuth } from '../../features/auth/authContext'

type ManagementSection = 'studio' | 'moderation'

type ManagementLayoutProps = {
  section: ManagementSection
}

export default function ManagementLayout({ section }: ManagementLayoutProps) {
  const studioMatch = useMatch('/studio/*')

  const { state } = useAuth()

  const canAccessModeration = state.status === 'authenticated' && state.user.roles.includes('ADMIN')

  return (
    <div className={styles.layout}>
      <SkipLink />

      <header className={styles.header}>
        <span className={styles.brand}>Metopa</span>

        <Link to="/">Voltar ao início</Link>

        <AuthControls />

        <ThemeSelector />
      </header>

      <div className={styles.workspace}>
        <nav aria-label="Navegação de gerenciamento" className={styles.navigation}>
          <p className={styles.navigationTitle}>Gerenciamento</p>

          {section === 'studio' && (
            <NavLink to="/studio" end className={studioMatch ? styles.sectionActive : undefined}>
              Studio
            </NavLink>
          )}

          {canAccessModeration && (
            <NavLink to="/admin/moderation" end>
              Moderação
            </NavLink>
          )}
        </nav>

        <main id="main-content" tabIndex={-1} className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
