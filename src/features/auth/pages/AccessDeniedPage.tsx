import { useEffect, useRef } from 'react'
import { Link } from 'react-router'

export default function AccessDeniedPage() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.title = 'Acesso negado | Metopa'

    mainRef.current?.focus()
  }, [])

  return (
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <h1>Acesso negado</h1>

      <p>Você não possui as permissões necessárias para acessar esta página.</p>

      <Link to="/">Voltar ao início</Link>
    </main>
  )
}
