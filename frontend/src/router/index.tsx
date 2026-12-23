import type { ReactElement } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import {
  AdminDashboardPage,
  AssociationDashboardPage,
  BenevoleDashboardPage,
} from '@/pages/private/DashboardPages'
import { AssociationRegistrationPage } from '@/pages/public/AssociationRegistrationPage'
import { HomePage } from '@/pages/public/HomePage'
import { LoginPage } from '@/pages/public/LoginPage'
import { RegistrationChoicePage } from '@/pages/public/RegistrationChoicePage'
import { VolunteerRegistrationPage } from '@/pages/public/VolunteerRegistrationPage'
import type { Role } from '@/services/auth'

// Déclaration unique des espaces protégés : ajouter un rôle = une seule entrée ici.
const roleRoutes = [
  { path: '/benevole', role: 'BENEVOLE', element: <BenevoleDashboardPage /> },
  { path: '/association', role: 'ASSOCIATION', element: <AssociationDashboardPage /> },
  { path: '/admin', role: 'ADMIN', element: <AdminDashboardPage /> },
] satisfies { path: string; role: Role; element: ReactElement }[]

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/register', element: <RegistrationChoicePage /> },
  { path: '/register/volunteer', element: <VolunteerRegistrationPage /> },
  { path: '/register/association', element: <AssociationRegistrationPage /> },
  { path: '/login', element: <LoginPage /> },
  ...roleRoutes.map(({ path, role, element }) => ({
    path,
    // Chaque espace est rendu derrière la garde de rôle correspondante.
    element: <ProtectedRoute role={role}>{element}</ProtectedRoute>,
  })),
])
