import { Outlet } from 'react-router'
import styles from './ReaderLayout.module.css'

export default function ReaderLayout() {
  return (
    <main className={styles.reader}>
      <Outlet />
    </main>
  )
}
