import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';

import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';

import { Link } from 'react-router-dom';
import { useMsal } from '@azure/msal-react';

import { applications } from '@/core/router/appRegistry';

export default function InicioPlataforma() {
  const { instance, accounts } = useMsal();

  const cuenta = instance.getActiveAccount() ?? accounts[0];

  const nombre = cuenta?.name || 'Usuario';

  // Temporalmente se muestran las aplicaciones registradas.
  // Posteriormente se filtrarán mediante permisos de Django.

  const aplicacionesDisponibles = applications;

  return (
    <Stack spacing={4}>
      {/* BIENVENIDA */}

      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>
          Bienvenido, {nombre}
        </Typography>

        <Typography color="text.secondary">
          Selecciona la aplicación con la que deseas trabajar.
        </Typography>
      </Box>

      {/* APLICACIONES */}

      <Box>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
          Mis aplicaciones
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
          {aplicacionesDisponibles.map((aplicacion) => {
            const Icono = aplicacion.icon;

            return (
              <Card
                key={aplicacion.id}
                variant="outlined"
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  transition: 'border-color 0.2s',
                  '&:hover': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    height: '100%',
                    p: 3,
                  }}
                >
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
                    <Icono sx={{ fontSize: 30 }} />
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {aplicacion.name}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
                    {aplicacion.description}
                  </Typography>

                  <Button
                    component={Link}
                    to={aplicacion.basePath}
                    endIcon={<ArrowForwardOutlined />}
                    sx={{
                      alignSelf: 'flex-start',
                      px: 0,
                    }}
                  >
                    Ingresar
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        {aplicacionesDisponibles.length === 0 && (
          <Typography color="text.secondary">
            No tienes aplicaciones disponibles. Contacta al administrador del portal.
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
