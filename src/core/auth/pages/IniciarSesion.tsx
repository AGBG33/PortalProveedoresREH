import { Button, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AuthLayout from '@/shared/layouts/AuthLayout';
import { AUTH_PATHS } from '../paths';
export default function IniciarSesion() {
  return (
    <AuthLayout>
      <Stack spacing={2.5}>
        <Typography variant="h3">Iniciar sesión</Typography>
        <Typography color="text.secondary">Bienvenido al portal de proveedores.</Typography>
        <TextField label="Correo electrónico" type="email" />
        <TextField label="Contraseña" type="password" />
        <Button variant="contained" disabled>
          Iniciar sesión
        </Button>
        <Button component={Link} to={AUTH_PATHS.FORGOT_PASSWORD}>
          ¿Olvidaste tu contraseña?
        </Button>
        <Button component={Link} to={AUTH_PATHS.REGISTER}>
          Crear cuenta por invitación
        </Button>
        {import.meta.env.DEV && (
          <Button variant="outlined" component={Link} to={'/apps'}>
            Vista previa del portal
          </Button>
        )}
        <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
          Acceso exclusivo para proveedores autorizados.
        </Typography>
      </Stack>
    </AuthLayout>
  );
}
