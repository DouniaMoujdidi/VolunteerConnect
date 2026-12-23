import type { ReactNode } from 'react'
import { AdminHeader } from '@/components/headers/AdminHeader'

export function AdminLayout({ children }: { children: ReactNode }) {
  return <><AdminHeader />{children}</>
}
