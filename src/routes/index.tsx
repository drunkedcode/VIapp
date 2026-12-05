
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/Shared/store/useAuthStore";

import AuthLayout from "@/Pages/auth/AuthLayout";
import ViLayout from "@/Layouts/ViLayout";
import BusinessLayout from "@/Layouts/Business/BusinessLayout";

// VI - Mundo Morador
import ViSplash from "@/Pages/vi/Splash/Splash";
import Feed from "@/Pages/vi/Feed/Feed";
import Directory from "@/Pages/vi/Directory/Directory";
import Camera from "@/Pages/vi/Camera/Camera";
import Favorites from "@/Pages/vi/Favorites/Favorites";
import Profile from "@/Pages/vi/User/User";
import Opportunities from "@/Pages/vi/Opportunities/Opportunities";
import CreateOpportunity from "@/Pages/vi/Opportunities/CreateOpportunity";

// Business - Mundo Empresário
import StatusBusiness from "@/Pages/Business/StatusBusiness";
import BusinessCreate from "@/Pages/Business/Create/Create";
import MyBusiness from "@/Pages/Business/Admin/MyBusiness";
import Analytics from "@/Pages/Business/Admin/Analytics/Analytics";
import Ads from "@/Pages/Business/Admin/Ads/Ads";

// Auth
import Login from "@/Pages/auth/partials/Login";
import Register from "@/Pages/auth/partials/Register";
import Recover from "@/Pages/auth/partials/Recover";

// Legal
import TermsOfUse from "@/Pages/legal/TermsOfUse";
import PrivacyPolicy from "@/Pages/legal/PrivacyPolicy";

// --- GUARDS ---

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  if (!isInitialized) return null;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function GuestRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  if (!isInitialized) return null;

  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  return <Outlet />;
}

// --- ROUTER ---

export const router = createBrowserRouter([
  { path: "/splash", element: <ViSplash /> },
  { path: "/", element: <Navigate to="/splash" replace /> },

  // Rutas públicas
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <Login /> },
          { path: "/register", element: <Register /> },
          { path: "/recover", element: <Recover /> },
        ],
      },
      { path: "/terms", element: <TermsOfUse /> },
      { path: "/privacy", element: <PrivacyPolicy /> },
    ],
  },

  // Rutas protegidas
  {
    element: <ProtectedRoute />,
    children: [
      // Mundo Morador - VI
      {
        element: <ViLayout />,
        children: [
          { path: "/feed", element: <Feed /> },
          { path: "/directory", element: <Directory /> },
          { path: "/camera", element: <Camera /> },
          { path: "/favorites", element: <Favorites /> },
          { path: "/profile", element: <Profile /> },
          { path: "/oportunity", element: <Opportunities /> },
          { path: "/oportunity/create", element: <CreateOpportunity /> },

          // Cadastro de negócio
          { path: "/business/create", element: <BusinessCreate /> },
        ],
      },

      // Mundo Empresário - Business
      {
        element: <BusinessLayout />,
        children: [
          { path: "/business/admin/myBusiness", element: <MyBusiness /> },
          { path: "/business/admin/analytics", element: <Analytics /> },
          { path: "/business/admin/ads",  element: <Ads /> },
        ],
      },

      // Status do cadastro do negócio
      { path: "/business/create/status", element: <StatusBusiness /> },
    ],
  },

  { path: "*", element: <Navigate to="/" replace /> },
]);
