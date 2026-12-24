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
import { MissionCataloguePage } from '@/pages/public/MissionCataloguePage'
import { RegistrationChoicePage } from '@/pages/public/RegistrationChoicePage'
import { VolunteerRegistrationPage } from '@/pages/public/VolunteerRegistrationPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/register', element: <RegistrationChoicePage /> },
  { path: '/register/volunteer', element: <VolunteerRegistrationPage /> },
  { path: '/register/association', element: <AssociationRegistrationPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/missions', element: <MissionCataloguePage /> },
  {
    path: '/benevole',
    element: (
      <ProtectedRoute role="BENEVOLE">
        <BenevoleDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/association',
    element: (
      <ProtectedRoute role="ASSOCIATION">
        <AssociationDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminDashboardPage />
      </ProtectedRoute>
    ),
  },
])
