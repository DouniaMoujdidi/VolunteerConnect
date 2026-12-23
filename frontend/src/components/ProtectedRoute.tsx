import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { getRole, isAuthenticated, roleHomePath, type Role } from '@/services/auth'

type ProtectedRouteProps = {
  role: Role
  children: ReactNode
}

/**
 * Garde d'accès par rôle (VL-19/T10).
 * - session absente/invalide -> page de connexion
 * - rôle incorrect -> espace du rôle courant (pas d'accès croisé entre espaces)
 * Le rôle provient de la session établie à la connexion (VL-18).
 */
export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }

  if (getRole() !== role) {
    return <Navigate to={roleHomePath()} replace />
  }

  return children
}
