import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useIsAuthenticated, useMsal } from '@azure/msal-react';

import { InteractionStatus } from '@azure/msal-browser';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';

import GppBadOutlined from '@mui/icons-material/GppBadOutlined';

import LogoRehau from '@/shared/components/LogoRehau';

import SessionProvider from '@/core/session/SessionProvider';

import { useSession } from '@/core/session/useSession';

import { AUTH_PATHS } from './paths';

// ==========================================
// PANTALLA DE CARGA
// ==========================================

function PantallaCarga({ mensaje }: { mensaje: string }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <CircularProgress />

      <Typography color="text.secondary">{mensaje}</Typography>
    </Box>
  );
}

// ==========================================
// PANTALLA DE ACCESO NO DISPONIBLE
// ==========================================

interface PantallaAccesoProps {
  titulo: string;
  mensaje: string;
  onRetry?: () => void;
}

function PantallaAcceso({ titulo, mensaje, onRetry }: PantallaAccesoProps) {
  const { instance, inProgress } = useMsal();

  async function cerrarSesion() {
    try {
      const cuenta = instance.getActiveAccount();

      await instance.logoutRedirect({
        account: cuenta ?? undefined,
      });
    } catch {
      console.error('[AUTH] No fue posible cerrar la sesión.');
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
        bgcolor: 'background.default',
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          width: '100%',
          maxWidth: 480,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Stack
          spacing={3}
          sx={{
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <LogoRehau width={150} />

          <GppBadOutlined color="error" sx={{ fontSize: 56 }} />

          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {titulo}
          </Typography>

          <Alert severity="warning" sx={{ width: '100%' }}>
            {mensaje}
          </Alert>

          <Typography variant="body2" color="text.secondary">
            Si el problema continúa, contacta al administrador del portal.
          </Typography>

          {onRetry && (
            <Button variant="outlined" onClick={onRetry} fullWidth>
              Reintentar
            </Button>
          )}

          <Button
            variant="contained"
            onClick={cerrarSesion}
            disabled={inProgress !== InteractionStatus.None}
            fullWidth
          >
            Cerrar sesión
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

// ==========================================
// VALIDAR SESIÓN DE DJANGO
// ==========================================

function RequirePortalSession() {
  const { estado, error, recargarSesion } = useSession();

  if (estado === 'cargando') {
    return <PantallaCarga mensaje="Verificando acceso al portal..." />;
  }

  if (estado === 'autorizado') {
    return <Outlet />;
  }

  if (estado === 'denegado') {
    return (
      <PantallaAcceso
        titulo="Acceso no autorizado"
        mensaje={error ?? 'No tienes autorización para acceder al portal.'}
        onRetry={recargarSesion}
      />
    );
  }

  if (estado === 'requiere_interaccion') {
    return (
      <PantallaAcceso
        titulo="Verificación de sesión"
        mensaje={error ?? 'Debes iniciar sesión nuevamente.'}
      />
    );
  }

  return (
    <PantallaAcceso
      titulo="Servicio no disponible"
      mensaje={error ?? 'No fue posible verificar tu sesión.'}
      onRetry={recargarSesion}
    />
  );
}

// ==========================================
// VALIDAR SESIÓN DE MICROSOFT
// ==========================================

export default function RequireAuth() {
  const isAuthenticated = useIsAuthenticated();

  const { instance, accounts, inProgress } = useMsal();

  const location = useLocation();

  if (
    inProgress === InteractionStatus.Startup ||
    inProgress === InteractionStatus.HandleRedirect ||
    (!isAuthenticated && inProgress !== InteractionStatus.None)
  ) {
    return <PantallaCarga mensaje="Verificando sesión de Microsoft..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to={AUTH_PATHS.LOGIN} state={{ from: location }} replace />;
  }

  const cuenta = instance.getActiveAccount() ?? (accounts.length === 1 ? accounts[0] : undefined);

  if (!cuenta) {
    return (
      <PantallaAcceso
        titulo="Sesión no disponible"
        mensaje="No se pudo identificar una cuenta activa de Microsoft."
      />
    );
  }

  // ==========================================
  // SESIÓN CENTRALIZADA DEL PORTAL
  // ==========================================

  return (
    <SessionProvider
      key={`${cuenta.homeAccountId}:${cuenta.tenantId}:${cuenta.localAccountId}`}
      account={cuenta}
    >
      <RequirePortalSession />
    </SessionProvider>
  );
}
