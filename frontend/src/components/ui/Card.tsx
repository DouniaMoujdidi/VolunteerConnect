import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
}

export function Card({ title, children }: CardProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      {title ? <h2 className="mb-2 text-base font-semibold text-slate-900">{title}</h2> : null}
      <div className="text-sm text-slate-600">{children}</div>
    </section>
  )
}
