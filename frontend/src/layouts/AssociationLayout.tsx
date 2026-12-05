import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'

export function AssociationLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
