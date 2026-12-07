import { Alert, Button, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AuthLayout from '@/shared/layouts/AuthLayout';
import { AUTH_PATHS } from '../paths';
export default function RestablecerContrasena() {
  return (
    <AuthLayout>
      <Stack spacing={2}>
        <Typography variant="h3">Restablecer contraseña</Typography>
        <Alert severity="info">Para continuar necesitas un enlace de recuperación válido.</Alert>
        <TextField label="Nueva contraseña" type="password" />
        <TextField label="Confirmar contraseña" type="password" />
        <Button variant="contained" disabled>
          Restablecer contraseña
        </Button>
        <Button component={Link} to={AUTH_PATHS.LOGIN}>
          Volver a iniciar sesión
        </Button>
      </Stack>
    </AuthLayout>
  );
}
