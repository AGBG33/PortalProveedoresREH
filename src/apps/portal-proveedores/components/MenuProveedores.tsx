import { Avatar, Box, Button, Divider, Stack, Typography } from '@mui/material';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import AddBoxOutlined from '@mui/icons-material/AddBoxOutlined';
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';
import PrintOutlined from '@mui/icons-material/PrintOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation } from '../routes/navegacion';
import { PATHS } from '../routes/rutas';
import { AUTH_PATHS } from '@/core/auth/paths';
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
  return (
    <Stack sx={{ px: 2, py: 3, width: 250, minHeight: '100%', height: '100%' }}>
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
                  '&:hover': { bgcolor: '#F0F4E7' },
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
      <Stack direction="row" spacing={1.3} sx={{ alignItems: 'center', px: 1, mb: 1 }}>
        <Avatar
          sx={{ bgcolor: '#F4DDEA', color: 'primary.main', width: 36, height: 36, fontSize: 14 }}
        >
          P
        </Avatar>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            Proveedor
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Portal de abastecimiento
          </Typography>
        </Box>
      </Stack>
      <Button
        component={Link}
        to={AUTH_PATHS.LOGIN}
        startIcon={<LogoutOutlined />}
        sx={{ justifyContent: 'flex-start', color: 'text.secondary' }}
      >
        Cerrar sesión
      </Button>
    </Stack>
  );
}
