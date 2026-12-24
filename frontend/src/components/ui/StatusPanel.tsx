import type { ReactNode } from 'react'

type StatusPanelProps = {
  title: string
  description?: string
  tone?: 'default' | 'error'
  role?: 'status' | 'alert'
  action?: ReactNode
  testId?: string
}

export function StatusPanel({
  title,
  description,
  tone = 'default',
  role = tone === 'error' ? 'alert' : 'status',
  action,
  testId,
}: StatusPanelProps) {
  const estErreur = tone === 'error'

  return (
    <div
      data-testid={testId}
      role={role}
      className={
        estErreur
          ? 'rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800'
          : 'rounded-2xl border border-[#daeaf3] bg-white p-10 text-center shadow-sm'
      }
    >
      <p className={estErreur ? 'font-semibold' : 'text-xl font-bold text-[#19202c]'}>{title}</p>
      {description && (
        <p className={estErreur ? 'mt-1 text-sm' : 'mt-2 text-sm text-slate-600'}>{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
