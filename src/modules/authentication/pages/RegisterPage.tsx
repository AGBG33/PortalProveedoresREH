import {Alert,Button,Stack,TextField,Typography} from '@mui/material';
import {Link} from 'react-router-dom';
import AuthLayout from '../../../shared/layouts/AuthLayout';
import {PATHS} from '../../../core/router/paths';
export default function RegisterPage(){return <AuthLayout><Stack spacing={2}><Typography variant="h3">Crear cuenta</Typography><Typography color="text.secondary">Crea tu cuenta para comenzar a administrar tu negocio</Typography><TextField label="Nombre completo" disabled/><TextField label="Correo autorizado" disabled/><TextField label="Contraseña" type="password" disabled/><TextField label="Confirmar contraseña" type="password" disabled/><Button variant="contained" disabled>Crear cuenta</Button><Button component={Link} to={PATHS.AUTH.LOGIN}>Volver a iniciar sesión</Button></Stack></AuthLayout>}
