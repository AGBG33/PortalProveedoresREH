import type { ReactNode } from 'react';

import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';

import GppBadOutlined from '@mui/icons-material/GppBadOutlined';

import { Link, Outlet } from 'react-router-dom';

import { usePermissions } from './usePermissions';

interface RequirePermissionProps {
  permisos: string | string[];

  aplicacion?: string;

  children?: ReactNode;
}

export default function RequirePermission({
  permisos,
  aplicacion,
  children,
}: RequirePermissionProps) {
  const { tieneAplicacion, tienePermisos } = usePermissions();

  const permisosRequeridos = typeof permisos === 'string' ? [permisos] : permisos;

  const accesoAplicacion = !aplicacion || tieneAplicacion(aplicacion);

  const accesoPermitido = accesoAplicacion && tienePermisos(permisosRequeridos);

  if (accesoPermitido) {
    return <>{children ?? <Outlet />}</>;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        py: 6,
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
          <GppBadOutlined color="error" sx={{ fontSize: 56 }} />

          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Permisos insuficientes
          </Typography>

          <Alert severity="warning" sx={{ width: '100%' }}>
            No tienes autorización para acceder a esta funcionalidad.
          </Alert>

          <Typography variant="body2" color="text.secondary">
            Contacta al administrador del portal si necesitas acceso a esta operación.
          </Typography>

          <Button component={Link} to="/apps" variant="contained" fullWidth>
            Volver a mis aplicaciones
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
