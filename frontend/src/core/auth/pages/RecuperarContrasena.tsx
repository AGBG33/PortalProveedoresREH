import { Alert, Button, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AuthLayout from '@/shared/layouts/AuthLayout';
import { AUTH_PATHS } from '../paths';
export default function RecuperarContrasena() {
  return (
    <AuthLayout>
      <Stack spacing={2}>
        <Typography variant="h3">Recuperar contraseña</Typography>
        <Typography color="text.secondary">
          Ingresa el correo asociado a tu cuenta y te enviaremos instrucciones para restablecer tu
          contraseña.
        </Typography>
        <TextField label="Correo electrónico" type="email" />
        <Button variant="contained">Enviar instrucciones</Button>
        <Alert severity="info">El envío de correos todavía no está habilitado.</Alert>
        <Button component={Link} to={AUTH_PATHS.LOGIN}>
          Volver a iniciar sesión
        </Button>
      </Stack>
    </AuthLayout>
  );
}
