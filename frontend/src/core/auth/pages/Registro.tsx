import { Button, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import AuthLayout from '@/shared/layouts/AuthLayout';
import { AUTH_PATHS } from '../paths';
export default function Registro() {
  return (
    <AuthLayout>
      <Stack spacing={2}>
        <Typography variant="h3">Crear cuenta</Typography>
        <Typography color="text.secondary">
          Crea tu cuenta para comenzar a administrar tu negocio
        </Typography>
        <TextField label="Nombre completo" />
        <TextField label="Correo electrónico" />
        <TextField label="Contraseña" type="password" />
        <TextField label="Confirmar contraseña" type="password" />
        <Button variant="contained" disabled>
          Crear cuenta
        </Button>
        <Button component={Link} to={AUTH_PATHS.LOGIN}>
          Volver a iniciar sesión
        </Button>
      </Stack>
    </AuthLayout>
  );
}
