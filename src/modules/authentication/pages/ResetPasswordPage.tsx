import {Alert,Button,Stack,TextField,Typography} from '@mui/material';
import {Link} from 'react-router-dom';
import AuthLayout from '../../../shared/layouts/AuthLayout';
import {PATHS} from '../../../core/router/paths';
export default function ResetPasswordPage(){return <AuthLayout><Stack spacing={2}><Typography variant="h3">Restablecer contraseña</Typography><Alert severity="info">Vista de diseño. Pendiente de integración con el servicio de identidad.</Alert><TextField label="Nueva contraseña" type="password" disabled/><TextField label="Confirmar contraseña" type="password" disabled/><Button variant="contained" disabled>Restablecer contraseña</Button><Button component={Link} to={PATHS.AUTH.LOGIN}>Volver a iniciar sesión</Button></Stack></AuthLayout>}
