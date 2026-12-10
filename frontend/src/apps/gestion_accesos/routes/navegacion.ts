import HomeOutlined from '@mui/icons-material/HomeOutlined';
import PeopleOutlineOutlined from '@mui/icons-material/PeopleOutlineOutlined';
import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';
import VpnKeyOutlined from '@mui/icons-material/VpnKeyOutlined';
import type { SeccionNavegacion } from '@/core/navigation/tipos';
import { PATHS } from './rutas';
export const navigation: SeccionNavegacion[] = [
  {id:'gestion_accesos.general',title:'GENERAL',items:[{id:'gestion_accesos.inicio',label:'Inicio',path:PATHS.DASHBOARD,icon:HomeOutlined,exact:true,requiredPermission:'gestion_accesos.access'}]},
  {id:'gestion_accesos.administracion',title:'ACCESOS',items:[{id:'gestion_accesos.usuarios',label:'Usuarios',path:PATHS.USUARIOS.LIST,icon:PeopleOutlineOutlined,exact:false,requiredPermission:'gestion_accesos.usuarios.view'}]},
  {id:'gestion_accesos.autorizacion',title:'AUTORIZACIÓN',items:[{id:'gestion_accesos.roles',label:'Roles',path:PATHS.ROLES.LIST,icon:AdminPanelSettingsOutlined,exact:true,requiredPermission:'gestion_accesos.roles.view'},{id:'gestion_accesos.permisos',label:'Permisos',path:PATHS.PERMISOS.LIST,icon:VpnKeyOutlined,exact:true,requiredPermission:'gestion_accesos.permisos.view'}]},
];
