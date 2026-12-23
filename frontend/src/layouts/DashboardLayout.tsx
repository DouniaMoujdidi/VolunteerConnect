import type { ReactNode } from 'react'
import { BenevoleHeader } from '@/components/headers/BenevoleHeader'
import { AssociationHeader } from '@/components/headers/AssociationHeader'

type DashboardLayoutProps = {
  space: 'benevole' | 'association'
  title: string
  subtitle: string
  children: ReactNode
}

export function DashboardLayout({ space, title, subtitle, children }: DashboardLayoutProps) {
  return (
    <>
      {space === 'benevole' ? <BenevoleHeader /> : <AssociationHeader />}
      <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 px-4 py-8 text-slate-900 sm:px-6">
        <div className="mx-auto w-full max-w-4xl">
          <section className="overflow-hidden rounded-2xl border border-blue-100 bg-white/95 p-6 shadow-xl shadow-blue-100/50 sm:p-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">{title}</h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </section>
        </div>
      </main>
    </>
  )
}
