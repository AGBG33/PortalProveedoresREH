import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';

import PeopleOutlineOutlined from '@mui/icons-material/PeopleOutlineOutlined';

import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';

import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';

import { Link } from 'react-router-dom';

import { useSession } from '@/core/session/useSession';

import { usePermissions } from '@/core/permissions/usePermissions';

import { PATHS } from '../../routes/rutas';

export default function Inicio() {
  const { usuario } = useSession();

  const { tienePermiso } = usePermissions();

  const puedeConsultarUsuarios = tienePermiso('gestion_accesos.usuarios.view');

  return (
    <Stack spacing={4}>
      {/* ENCABEZADO */}

      <Box>
        <Typography variant="caption" color="text.secondary">
          Gestión de accesos / Inicio
        </Typography>

        <Typography variant="h3" sx={{ mt: 1, mb: 1 }}>
          Gestión de accesos
        </Typography>

        <Typography color="text.secondary">
          Administra los usuarios y las autorizaciones del portal de proveedores.
        </Typography>
      </Box>

      {/* BIENVENIDA */}

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2.5}
            sx={{
              alignItems: {
                xs: 'flex-start',
                sm: 'center',
              },
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 2,
                bgcolor: '#E6EFCF',
                color: '#40551C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <AdminPanelSettingsOutlined sx={{ fontSize: 36 }} />
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Bienvenido, {usuario?.nombre_completo || 'Usuario'}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Desde este módulo podrás administrar los accesos de la plataforma.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* FUNCIONALIDADES DISPONIBLES */}

      <Box>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
          Funcionalidades disponibles
        </Typography>

        <Box
          sx={{
            display: 'grid',

            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },

            gap: 2.5,
          }}
        >
          {puedeConsultarUsuarios && (
            <Card
              variant="outlined"
              sx={{
                borderRadius: 3,
                transition: 'border-color 0.2s',

                '&:hover': {
                  borderColor: 'primary.main',
                },
              }}
            >
              <CardContent>
                <Stack spacing={2}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      bgcolor: '#E6EFCF',
                      color: '#40551C',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <PeopleOutlineOutlined sx={{ fontSize: 30 }} />
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Usuarios
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Consulta los usuarios registrados y su información de acceso.
                  </Typography>

                  <Button
                    component={Link}
                    to={PATHS.USUARIOS.LIST}
                    endIcon={<ArrowForwardOutlined />}
                    sx={{
                      alignSelf: 'flex-start',
                      px: 0,
                    }}
                  >
                    Consultar usuarios
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}
        </Box>

        {!puedeConsultarUsuarios && (
          <Typography color="text.secondary">
            No tienes funcionalidades adicionales asignadas en esta aplicación.
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
