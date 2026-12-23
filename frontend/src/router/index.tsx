import { createBrowserRouter } from "react-router-dom";
import { PublicLayout } from "@/layouts/PublicLayout";
import { ExploreMissionsPage } from "@/pages/public/ExploreMissionsPage";
import { WorkspaceSectionPage } from "@/pages/private/WorkspaceSectionPage";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AdminDashboardPage } from "@/pages/admin/AdminDashboardPage";
import { AdminLayout } from "@/layouts/AdminLayout";
import { AdminSectionPage } from "@/pages/admin/AdminSectionPage";
import { AssociationDossierPage } from "@/pages/admin/AssociationDossierPage";
import {
  AssociationDashboardPage,
  BenevoleDashboardPage,
} from "@/pages/private/DashboardPages";
import { AssociationRegistrationPage } from "@/pages/public/AssociationRegistrationPage";
import { HomePage } from "@/pages/public/HomePage";
import { LoginPage } from "@/pages/public/LoginPage";
import { RegistrationChoicePage } from "@/pages/public/RegistrationChoicePage";
import { VolunteerRegistrationPage } from "@/pages/public/VolunteerRegistrationPage";

export const router = createBrowserRouter([
  { path: "/", element: <PublicLayout><HomePage /></PublicLayout> },
  { path: "/register", element: <PublicLayout><RegistrationChoicePage /></PublicLayout> },
  { path: "/register/volunteer", element: <PublicLayout><VolunteerRegistrationPage /></PublicLayout> },
  { path: "/register/association", element: <PublicLayout><AssociationRegistrationPage /></PublicLayout> },
  { path: "/login", element: <PublicLayout><LoginPage /></PublicLayout> },
  {
    path: "/benevole",
    element: (
      <ProtectedRoute role="BENEVOLE">
        <BenevoleDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/association",
    element: (
      <ProtectedRoute role="ASSOCIATION">
        <AssociationDashboardPage />
      </ProtectedRoute>
    ),
  },
  { path: "/missions", element: <PublicLayout><ExploreMissionsPage /></PublicLayout> },
  {
    path: "/benevole/missions",
    element: <ProtectedRoute role="BENEVOLE"><WorkspaceSectionPage space="benevole" title="Explorer les missions" /></ProtectedRoute>,
  },
  {
    path: "/benevole/candidatures",
    element: <ProtectedRoute role="BENEVOLE"><WorkspaceSectionPage space="benevole" title="Mes candidatures" /></ProtectedRoute>,
  },
  {
    path: "/benevole/profil",
    element: <ProtectedRoute role="BENEVOLE"><WorkspaceSectionPage space="benevole" title="Mon profil" /></ProtectedRoute>,
  },
  {
    path: "/benevole/parametres",
    element: <ProtectedRoute role="BENEVOLE"><WorkspaceSectionPage space="benevole" title="Paramètres" /></ProtectedRoute>,
  },
  {
    path: "/association/missions",
    element: <ProtectedRoute role="ASSOCIATION"><WorkspaceSectionPage space="association" title="Mes missions" /></ProtectedRoute>,
  },
  {
    path: "/association/candidatures",
    element: <ProtectedRoute role="ASSOCIATION"><WorkspaceSectionPage space="association" title="Candidatures" /></ProtectedRoute>,
  },
  {
    path: "/association/missions/nouvelle",
    element: <ProtectedRoute role="ASSOCIATION"><WorkspaceSectionPage space="association" title="Créer une mission" /></ProtectedRoute>,
  },
  {
    path: "/association/profil",
    element: <ProtectedRoute role="ASSOCIATION"><WorkspaceSectionPage space="association" title="Mon profil" /></ProtectedRoute>,
  },
  {
    path: "/association/parametres",
    element: <ProtectedRoute role="ASSOCIATION"><WorkspaceSectionPage space="association" title="Paramètres" /></ProtectedRoute>,
  },
  {
    path: "/admin/associations",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminDashboardPage />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminSectionPage section="Tableau de bord" />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/utilisateurs",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminSectionPage section="Utilisateurs" />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/missions",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminSectionPage section="Missions" />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/profil",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminSectionPage section="Mon profil" />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/parametres",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AdminSectionPage section="Paramètres" />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/associations/:id",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout>
          <AssociationDossierPage />
        </AdminLayout>
      </ProtectedRoute>
    ),
  },
]);
