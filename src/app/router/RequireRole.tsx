import { useEffect, useRef } from 'react'
import { Outlet } from 'react-router'
import { useAuth } from '../../features/auth/authContext'
import type { UserRole } from '../../features/auth/api/authApi'
import AccessDeniedPage from '../../features/auth/pages/AccessDeniedPage'

type RequireRoleProps = {
  role: UserRole
}

export default function RequireRole({ role }: RequireRoleProps) {
  const { state } = useAuth()

  const isAllowed = state.status === 'authenticated' && state.user.roles.includes(role)

  const previousAccess = useRef(isAllowed)

  useEffect(() => {
    if (isAllowed && !previousAccess.current) {
      document.getElementById('main-content')?.focus()
    }

    previousAccess.current = isAllowed
  }, [isAllowed])

  if (state.status !== 'authenticated') {
    return null
  }

  if (!isAllowed) {
    return <AccessDeniedPage />
  }

  return <Outlet />
}
