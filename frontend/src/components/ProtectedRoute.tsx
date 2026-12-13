import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { getRole, isAuthenticated, roleHomePath, type Role } from '@/services/auth'

type ProtectedRouteProps = {
  role: Role
  children: ReactNode
}

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }

  if (getRole() !== role) {
    return <Navigate to={roleHomePath()} replace />
  }

  return <>{children}</>
}
