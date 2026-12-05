import { createBrowserRouter } from 'react-router-dom'
import { AdminLayout } from '../layouts/AdminLayout'
import { AssociationLayout } from '../layouts/AssociationLayout'
import { BenevoleLayout } from '../layouts/BenevoleLayout'
import { PublicLayout } from '../layouts/PublicLayout'
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage'
import { AssociationDashboardPage } from '../pages/association/AssociationDashboardPage'
import { BenevoleDashboardPage } from '../pages/benevole/BenevoleDashboardPage'
import { LandingPage } from '../pages/public/LandingPage'
import { LoginPage } from '../pages/public/LoginPage'
import { NotFoundPage } from '../pages/public/NotFoundPage'
import { RegisterPage } from '../pages/public/RegisterPage'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    path: '/benevole',
    element: <BenevoleLayout />,
    children: [{ index: true, element: <BenevoleDashboardPage /> }],
  },
  {
    path: '/association',
    element: <AssociationLayout />,
    children: [{ index: true, element: <AssociationDashboardPage /> }],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [{ index: true, element: <AdminDashboardPage /> }],
  },
  { path: '*', element: <NotFoundPage /> },
])
