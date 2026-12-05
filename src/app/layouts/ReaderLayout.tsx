import { Outlet } from 'react-router'
import styles from './ReaderLayout.module.css'

export default function ReaderLayout() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.reader}>
      <Outlet />
    </main>
  )
}
