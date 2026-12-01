import {Alert,Button,Stack,TextField,Typography} from '@mui/material';
import {Link} from 'react-router-dom';
import AuthLayout from '../../../shared/layouts/AuthLayout';
import {PATHS} from '../../../core/router/paths';
export default function ForgotPasswordPage(){return <AuthLayout><Stack spacing={2}><Typography variant="h3">Recuperar contraseña</Typography><Typography color="text.secondary">Ingresa el correo asociado a tu cuenta para recibir instrucciones.</Typography><TextField label="Correo electrónico" type="email" disabled/><Button variant="contained" disabled>Enviar instrucciones</Button><Alert severity="info">El envío de correos todavía no está habilitado.</Alert><Button component={Link} to={PATHS.AUTH.LOGIN}>Volver a iniciar sesión</Button></Stack></AuthLayout>}
