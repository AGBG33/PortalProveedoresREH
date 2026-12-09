import { useState } from 'react';

import { Alert, Avatar, Box, Button, Divider, Stack, Typography } from '@mui/material';

import HomeOutlined from '@mui/icons-material/HomeOutlined';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import AddBoxOutlined from '@mui/icons-material/AddBoxOutlined';
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';
import PrintOutlined from '@mui/icons-material/PrintOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';

import { NavLink, useLocation } from 'react-router-dom';

import { useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';

import { navigation } from '../routes/navegacion';
import { PATHS } from '../routes/rutas';

import LogoRehau from '@/shared/components/LogoRehau';

const iconos = [
  HomeOutlined,
  ShoppingCartOutlined,
  AddBoxOutlined,
  LocalShippingOutlined,
  PrintOutlined,
  DescriptionOutlined,
];

const secciones = ['GENERAL', '', 'ASN', '', 'DOCUMENTOS', ''];

export default function MenuProveedores({ onNavigate }: { onNavigate: () => void }) {
  const { pathname } = useLocation();

  const { instance, accounts, inProgress } = useMsal();

  const [cerrandoSesion, setCerrandoSesion] = useState(false);

  const [errorSesion, setErrorSesion] = useState('');

  const cuenta = instance.getActiveAccount() ?? accounts[0];

  const nombre = cuenta?.name || 'Proveedor';

  const claims = cuenta?.idTokenClaims;

  const correo = (typeof claims?.email === 'string' ? claims.email : cuenta?.username) ?? '';

  const iniciales = nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('')
    .toUpperCase();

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

      <Stack spacing={0.6} component="nav" aria-label="Navegación principal">
        {navigation.map((n, i) => {
          const Icono = iconos[i];

          const activo =
            n.path === PATHS.ASN.LIST
              ? (pathname === n.path || pathname.startsWith(`${n.path}/`)) &&
                pathname !== PATHS.ASN.CREATE
              : pathname === n.path;

          return (
            <Box key={n.path}>
              {secciones[i] && (
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    px: 1.5,
                    mt: i ? 2.5 : 0,
                    mb: 1,
                    color: 'text.secondary',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  {secciones[i]}
                </Typography>
              )}

              <Button
                component={NavLink}
                to={n.path}
                end={n.path !== PATHS.ASN.LIST}
                onClick={onNavigate}
                startIcon={<Icono fontSize="small" />}
                fullWidth
                sx={{
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  py: 1.2,
                  px: 1.4,
                  minHeight: 43,
                  color: activo ? '#40551C' : 'text.primary',
                  bgcolor: activo ? '#E6EFCF' : 'transparent',
                  fontWeight: activo ? 700 : 500,
                  '&:hover': {
                    bgcolor: '#F0F4E7',
                  },
                }}
              >
                {n.label}
              </Button>
            </Box>
          );
        })}
      </Stack>

      <Box sx={{ flex: 1, minHeight: 32 }} />

      <Divider sx={{ mb: 2 }} />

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

      {errorSesion && (
        <Alert severity="error" sx={{ my: 1 }}>
          {errorSesion}
        </Alert>
      )}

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
