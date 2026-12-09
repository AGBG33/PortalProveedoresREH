import { useState } from 'react';

import { Alert, Avatar, Box, Button, Divider, Stack, Typography } from '@mui/material';

import LogoutOutlined from '@mui/icons-material/LogoutOutlined';

import { useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';

import AppsOutlined from '@mui/icons-material/AppsOutlined';

import { Link, useLocation } from 'react-router-dom';

import LogoRehau from '@/shared/components/LogoRehau';

import { usePermissions } from '@/core/permissions/usePermissions';

import MenuAplicacion from './MenuAplicacion';
import { useSession } from '@/core/session/useSession';

interface MenuPrincipalProps {
  onNavigate: () => void;
}

export default function MenuPrincipal({ onNavigate }: MenuPrincipalProps) {
  const { instance, accounts, inProgress } = useMsal();

  const [cerrandoSesion, setCerrandoSesion] = useState(false);

  const [errorSesion, setErrorSesion] = useState('');

  // ==========================================
  // INFORMACIÓN DEL USUARIO
  // ==========================================

  const { usuario } = useSession();

  const cuenta = instance.getActiveAccount() ?? (accounts.length === 1 ? accounts[0] : undefined);

  const nombre = usuario?.nombre_completo || 'Usuario';

  const correo = usuario?.email || '';

  const iniciales = nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('')
    .toUpperCase();

  const { pathname } = useLocation();

  const inicioActivo = pathname === '/apps';
  // ==========================================
  // CIERRE DE SESIÓN
  // ==========================================

  async function cerrarSesion() {
    if (cerrandoSesion || inProgress !== InteractionStatus.None) {
      return;
    }

    setErrorSesion('');
    setCerrandoSesion(true);

    try {
      await instance.logoutRedirect({
        account: cuenta,
      });
    } catch (error) {
      console.error('[AUTH] Error al cerrar sesión:', error);

      setErrorSesion('No fue posible completar el cierre de sesión.');

      setCerrandoSesion(false);
    }
  }

  // ==========================================
  // APLICACIONES DISPONIBLES
  // ==========================================

  // Temporalmente se muestran las aplicaciones
  // registradas en el frontend.
  // Django determinará los accesos posteriormente.

  const { aplicacionesDisponibles } = usePermissions();

  // ==========================================
  // MENÚ PRINCIPAL
  // ==========================================

  return (
    <Stack
      sx={{
        px: 2,
        py: 3,
        width: 250,
        minHeight: '100%',
        height: '100%',
      }}
    >
      {/* LOGOTIPO */}

      <Box sx={{ px: 1.5, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
          }}
        >
          <LogoRehau width={140} />
        </Box>

        <Typography variant="caption" color="text.secondary">
          Portal de proveedores
        </Typography>
      </Box>

      {/* NAVEGACIÓN GENERAL */}

      <Stack spacing={2.5} component="nav" aria-label="Navegación principal">
        <Button
          component={Link}
          to="/apps"
          onClick={onNavigate}
          startIcon={<AppsOutlined />}
          aria-current={inicioActivo ? 'page' : undefined}
          fullWidth
          sx={{
            justifyContent: 'flex-start',
            textAlign: 'left',
            py: 1.2,
            px: 1.4,
            minHeight: 43,

            color: inicioActivo ? '#40551C' : 'text.primary',

            bgcolor: inicioActivo ? '#E6EFCF' : 'transparent',

            fontWeight: inicioActivo ? 700 : 500,

            '&:hover': {
              bgcolor: '#F0F4E7',
            },
          }}
        >
          Mis aplicaciones
        </Button>

        <Divider />
        {aplicacionesDisponibles.map((aplicacion, index) => (
          <Box key={aplicacion.id}>
            {index > 0 && <Divider sx={{ mb: 2 }} />}

            <MenuAplicacion aplicacion={aplicacion} onNavigate={onNavigate} />
          </Box>
        ))}
      </Stack>

      <Box sx={{ flex: 1, minHeight: 32 }} />

      <Divider sx={{ mb: 2 }} />

      {/* INFORMACIÓN DEL USUARIO */}

      <Stack
        direction="row"
        spacing={1.3}
        sx={{
          alignItems: 'center',
          px: 1,
          mb: 1,
        }}
      >
        <Avatar
          sx={{
            bgcolor: '#F4DDEA',
            color: 'primary.main',
            width: 36,
            height: 36,
            fontSize: 14,
          }}
        >
          {iniciales}
        </Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              overflowWrap: 'anywhere',
            }}
          >
            {nombre}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: 'block',
              overflowWrap: 'anywhere',
            }}
          >
            {correo}
          </Typography>
        </Box>
      </Stack>

      {/* ERRORES DE SESIÓN */}

      {errorSesion && (
        <Alert severity="error" sx={{ my: 1 }}>
          {errorSesion}
        </Alert>
      )}

      {/* CERRAR SESIÓN */}

      <Button
        onClick={cerrarSesion}
        disabled={cerrandoSesion || inProgress !== InteractionStatus.None}
        startIcon={<LogoutOutlined />}
        sx={{
          justifyContent: 'flex-start',
          color: 'text.secondary',
        }}
      >
        {cerrandoSesion ? 'Cerrando sesión...' : 'Cerrar sesión'}
      </Button>
    </Stack>
  );
}
