import { Link, NavLink, Outlet } from 'react-router'
import AuthControls from '../../features/auth/components/AuthControls'
import ThemeSelector from '../../shared/theme/ThemeSelector'
import SkipLink from './SkipLink'
import styles from './MainLayout.module.css'
import { useAuth } from '../../features/auth/authContext'

export default function MainLayout() {
  const { state } = useAuth()

  const canAccessModeration = state.status === 'authenticated' && state.user.roles.includes('ADMIN')

  return (
    <>
      <SkipLink />

      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Metopa
        </Link>

        <nav aria-label="Navegação principal" className={styles.navigation}>
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/library">Biblioteca</NavLink>
          <NavLink to="/studio">Studio</NavLink>

          {canAccessModeration && (
            <NavLink to="/admin/moderation" end>
              Moderação
            </NavLink>
          )}

          <AuthControls showRegistration />
        </nav>

        <ThemeSelector />
      </header>

      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  )
}
