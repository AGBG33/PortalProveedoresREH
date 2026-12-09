import { BrowserRouter, Navigate, useRoutes, useLocation } from 'react-router-dom';

import { AUTH_PATHS } from '../auth/paths';

import IniciarSesion from '../auth/pages/IniciarSesion';
import Registro from '../auth/pages/Registro';
import RecuperarContrasena from '../auth/pages/RecuperarContrasena';
import RestablecerContrasena from '../auth/pages/RestablecerContrasena';

import RequireAuth from '../auth/RequireAuth';
import LayoutPrincipal from '../layouts/LayoutPrincipal';
import InicioPlataforma from '../pages/InicioPlataforma';

import { applications } from './appRegistry';
import RequirePermission from '@/core/permissions/RequirePermission';

function LegacyRedirect() {
  const { pathname, search, hash } = useLocation();

  return (
    <Navigate
      to={(pathname === '/dashboard' ? '/suppliers' : '/suppliers' + pathname) + search + hash}
      replace
    />
  );
}

function PlatformRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <Navigate to={AUTH_PATHS.LOGIN} replace />,
    },

    // ==========================================
    // RUTAS PÚBLICAS
    // ==========================================

    {
      path: AUTH_PATHS.LOGIN,
      element: <IniciarSesion />,
    },
    {
      path: AUTH_PATHS.REGISTER,
      element: <Registro />,
    },
    {
      path: AUTH_PATHS.FORGOT_PASSWORD,
      element: <RecuperarContrasena />,
    },
    {
      path: AUTH_PATHS.RESET_PASSWORD,
      element: <RestablecerContrasena />,
    },

    // ==========================================
    // RUTAS PROTEGIDAS
    // ==========================================

    {
      element: <RequireAuth />,

      children: [
        // Compatibilidad con rutas anteriores

        {
          path: '/dashboard',
          element: <LegacyRedirect />,
        },
        {
          path: '/purchase-orders',
          element: <LegacyRedirect />,
        },
        {
          path: '/asn/*',
          element: <LegacyRedirect />,
        },
        {
          path: '/documents/*',
          element: <LegacyRedirect />,
        },

        // Layout general de la plataforma

        {
          element: <LayoutPrincipal />,

          children: [
            // Inicio general de aplicaciones

            {
              path: '/apps',
              element: <InicioPlataforma />,
            },

            // Aplicaciones registradas

            ...applications.map((app) => ({
              element: <RequirePermission aplicacion={app.id} permisos={app.requiredPermission} />,
              children: app.routes,
            })),
          ],
        },
      ],
    },

    {
      path: '*',
      element: <Navigate to={AUTH_PATHS.LOGIN} replace />,
    },
  ]);
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <PlatformRoutes />
    </BrowserRouter>
  );
}
