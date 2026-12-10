import { useEffect, useRef, useState } from 'react';

import { Alert, Box, Button, Stack, TextField, Typography, CircularProgress } from '@mui/material';

import { Link, Navigate, useLocation } from 'react-router-dom';

import { useMsal, useIsAuthenticated } from '@azure/msal-react';

import { InteractionStatus, AuthError, EventType } from '@azure/msal-browser';

import { applications } from '@/core/router/appRegistry';

import AuthLayout from '@/shared/layouts/AuthLayout';
import { AUTH_PATHS } from '../paths';
import { loginRequest } from '../msalConfig';

const DESTINO_KEY = 'rehau:auth:destino';
const CORREO_KEY = 'rehau:auth:correo';

function obtenerDestino(path?: string): string {
  if (
    typeof path !== 'string' ||
    !path.startsWith('/') ||
    path.startsWith('//') ||
    path.includes('\\') ||
    /[\u0000-\u001F\u007F]/.test(path)
  ) {
    return '/apps';
  }

  let destino: URL;

  try {
    destino = new URL(path, window.location.origin);
  } catch {
    return '/apps';
  }

  if (destino.origin !== window.location.origin) {
    return '/apps';
  }

  const ruta = destino.pathname;

  if (ruta === '/apps') {
    return ruta;
  }

  const rutaRegistrada = applications.some(
    (app) => ruta === app.basePath || ruta.startsWith(`${app.basePath}/`),
  );

  return rutaRegistrada ? ruta : '/apps';
}

export default function IniciarSesion() {
  const { instance, inProgress } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const location = useLocation();

  const destino = obtenerDestino(
    location.state?.from?.pathname ?? sessionStorage.getItem(DESTINO_KEY) ?? undefined,
  );

  const [correo, setCorreo] = useState(() => sessionStorage.getItem(CORREO_KEY) ?? '');

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');

  const ocupadoRef = useRef(false);

  // ==========================================
  // MANEJO DE ERRORES DE AUTENTICACIÓN
  // ==========================================

  function mostrarError(err: unknown) {
    const codigo = err instanceof AuthError ? err.errorCode : '';

    setCargando(false);
    ocupadoRef.current = false;

    console.warn('[AUTH] Código de error:', codigo);

    switch (codigo) {
      case 'user_cancelled':
      case 'access_denied':
        setAviso(
          'El inicio de sesión no se completó. Puedes verificar tu correo e intentarlo nuevamente.',
        );
        break;

      case 'timed_out':
        setAviso('No se completó la autenticación. Inténtalo nuevamente.');
        break;

      case 'interaction_in_progress':
        setAviso(
          'Existe una autenticación pendiente. Recarga la página antes de intentarlo nuevamente.',
        );
        break;

      default:
        setError('No fue posible iniciar sesión. Verifica tus datos e inténtalo nuevamente.');
        break;
    }
  }

  // ==========================================
  // EVENTOS DE AUTENTICACIÓN
  // ==========================================

  useEffect(() => {
    const callbackId = instance.addEventCallback((event) => {
      if (event.eventType === EventType.ACQUIRE_TOKEN_FAILURE) {
        mostrarError(event.error);
      }
    });

    return () => {
      if (callbackId) {
        instance.removeEventCallback(callbackId);
      }
    };
  }, [instance]);

  // ==========================================
  // RECUPERACIÓN AL REGRESAR CON BOTÓN ATRÁS
  // ==========================================

  useEffect(() => {
    function recuperarFormulario(event: PageTransitionEvent) {
      if (event.persisted) {
        window.location.reload();
      }
    }

    window.addEventListener('pageshow', recuperarFormulario);

    return () => {
      window.removeEventListener('pageshow', recuperarFormulario);
    };
  }, []);

  // ==========================================
  // INICIAR SESIÓN MEDIANTE REDIRECCIÓN
  // ==========================================

  async function iniciarSesion() {
    if (ocupadoRef.current || inProgress !== InteractionStatus.None) {
      return;
    }

    setError('');
    setAviso('');

    const correoLimpio = correo.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoLimpio)) {
      setError('Ingresa un correo electrónico válido.');

      return;
    }

    ocupadoRef.current = true;
    setCargando(true);

    try {
      sessionStorage.setItem(DESTINO_KEY, destino);

      sessionStorage.setItem(CORREO_KEY, correoLimpio);

      console.info('[AUTH] Iniciando autenticación por redirección');

      await instance.loginRedirect({
        ...loginRequest,
        loginHint: correoLimpio,
      });
    } catch (err) {
      mostrarError(err);
    } finally {
      ocupadoRef.current = false;
      setCargando(false);
    }
  }

  // ==========================================
  // VERIFICACIÓN DE SESIÓN
  // ==========================================

  if (inProgress === InteractionStatus.Startup || inProgress === InteractionStatus.HandleRedirect) {
    return (
      <AuthLayout>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            py: 4,
          }}
        >
          <CircularProgress />

          <Typography color="text.secondary">Verificando sesión...</Typography>
        </Box>
      </AuthLayout>
    );
  }

  if (isAuthenticated && inProgress === InteractionStatus.None) {
    return <Navigate to={destino} replace />;
  }

  // ==========================================
  // VISTA DE INICIO DE SESIÓN
  // ==========================================

  return (
    <AuthLayout>
      <Stack spacing={2.5}>
        <Typography variant="h3">Iniciar sesión</Typography>

        <Typography color="text.secondary">Bienvenido al portal de proveedores.</Typography>

        {error && (
          <Alert severity="error" onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {aviso && (
          <Alert severity="info" onClose={() => setAviso('')}>
            {aviso}
          </Alert>
        )}

        <TextField
          label="Correo electrónico"
          type="email"
          value={correo}
          onChange={(e) => {
            setCorreo(e.target.value);
            setError('');
            setAviso('');
          }}
          disabled={cargando}
          autoComplete="email"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              void iniciarSesion();
            }
          }}
        />

        <Button
          variant="contained"
          onClick={iniciarSesion}
          disabled={cargando || inProgress !== InteractionStatus.None}
        >
          {cargando ? (
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <CircularProgress size={20} color="inherit" />

              <span>Redirigiendo...</span>
            </Stack>
          ) : (
            'Iniciar sesión'
          )}
        </Button>

        <Button component={Link} to={AUTH_PATHS.FORGOT_PASSWORD}>
          ¿Olvidaste tu contraseña?
        </Button>

        <Button component={Link} to={AUTH_PATHS.REGISTER}>
          Solicitar acceso al portal
        </Button>

        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
          Acceso exclusivo para proveedores autorizados.
        </Typography>
      </Stack>
    </AuthLayout>
  );
}
