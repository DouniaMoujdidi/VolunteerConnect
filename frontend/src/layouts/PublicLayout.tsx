import type { ReactNode } from 'react'
import { getRole, isAuthenticated } from '@/services/auth'
import { AdminHeader } from '@/components/headers/AdminHeader'
import { VisiteurHeader } from '@/components/headers/VisiteurHeader'
import { BenevoleHeader } from '@/components/headers/BenevoleHeader'
import { AssociationHeader } from '@/components/headers/AssociationHeader'

export function PublicLayout({ children }: { children: ReactNode }) {
  const role = isAuthenticated() ? getRole() : null
  const header = role === 'ADMIN' ? <AdminHeader />
    : role === 'BENEVOLE' ? <BenevoleHeader />
    : role === 'ASSOCIATION' ? <AssociationHeader /> : <VisiteurHeader />
  return <>{header}{children}</>
}
