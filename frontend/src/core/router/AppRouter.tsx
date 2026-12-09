import { BrowserRouter, Navigate, useRoutes, useLocation } from 'react-router-dom';

import { AUTH_PATHS } from '../auth/paths';

import IniciarSesion from '../auth/pages/IniciarSesion';
import Registro from '../auth/pages/Registro';
import RecuperarContrasena from '../auth/pages/RecuperarContrasena';
import RestablecerContrasena from '../auth/pages/RestablecerContrasena';

import RequireAuth from '../auth/RequireAuth';
import { applications } from './appRegistry';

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

    // Rutas públicas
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

    // Rutas protegidas
    {
      element: <RequireAuth />,

      children: [
        {
          path: '/apps',
          element: <Navigate to={applications[0].basePath} replace />,
        },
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

        ...applications.flatMap((app) => app.routes),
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
