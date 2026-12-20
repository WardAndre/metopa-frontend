import { Link, NavLink, Outlet } from 'react-router'
import AuthControls from '../../features/auth/components/AuthControls'
import ThemeSelector from '../../shared/theme/ThemeSelector'
import SkipLink from './SkipLink'
import styles from './MainLayout.module.css'

export default function MainLayout() {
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
