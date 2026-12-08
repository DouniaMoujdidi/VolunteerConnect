import { createBrowserRouter } from 'react-router-dom'
import { AssociationRegistrationPage } from '@/pages/public/AssociationRegistrationPage'
import { HomePage } from '@/pages/public/HomePage'
import { LoginPage } from '@/pages/public/LoginPage'
import { RegistrationChoicePage } from '@/pages/public/RegistrationChoicePage'
import { VolunteerRegistrationPage } from '@/pages/public/VolunteerRegistrationPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/register', element: <RegistrationChoicePage /> },
  { path: '/register/volunteer', element: <VolunteerRegistrationPage /> },
  { path: '/register/association', element: <AssociationRegistrationPage /> },
  { path: '/login', element: <LoginPage /> },
])
