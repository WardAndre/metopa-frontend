import { useTheme, type ThemePreference } from './themeContext'
import styles from './ThemeSelector.module.css'

export default function ThemeSelector() {
  const { preference, setPreference } = useTheme()

  return (
    <label className={styles.selector}>
      <span>Tema</span>

      <select
        className={styles.control}
        value={preference}
        onChange={(event) => {
          setPreference(event.currentTarget.value as ThemePreference)
        }}
      >
        <option value="system">Sistema</option>
        <option value="light">Claro</option>
        <option value="dark">Escuro</option>
      </select>
    </label>
  )
}
