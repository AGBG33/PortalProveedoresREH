import type { RouteObject } from 'react-router-dom';
import RequirePermission from '@/core/permissions/RequirePermission';
import { PATHS } from './rutas';
import Inicio from '../inicio/pages/Inicio';
import ConsultarUsuarios from '../usuarios/pages/ConsultarUsuarios';
import ConsultarRoles from '../roles/pages/ConsultarRoles';
import ConsultarPermisos from '../permisos/pages/ConsultarPermisos';
export const rutasGestionAccesos: RouteObject[] = [
 {path:PATHS.DASHBOARD,element:<RequirePermission permisos="gestion_accesos.access"><Inicio/></RequirePermission>},
 {path:PATHS.USUARIOS.LIST,element:<RequirePermission permisos="gestion_accesos.usuarios.view"><ConsultarUsuarios/></RequirePermission>},
 {path:PATHS.ROLES.LIST,element:<RequirePermission permisos="gestion_accesos.roles.view"><ConsultarRoles/></RequirePermission>},
 {path:PATHS.PERMISOS.LIST,element:<RequirePermission permisos="gestion_accesos.permisos.view"><ConsultarPermisos/></RequirePermission>},
];
