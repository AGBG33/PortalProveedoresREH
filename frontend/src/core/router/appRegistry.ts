import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';

import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined';

import type { Aplicacion } from './tipos';

// ==========================================
// SUMINISTROS Y ASN
// ==========================================

import { rutasSuministros } from '@/apps/suministros/routes/RutasSuministros';

import { navigation as navegacionSuministros } from '@/apps/suministros/routes/navegacion';

// ==========================================
// GESTIÓN DE ACCESOS
// ==========================================

import { rutasGestionAccesos } from '@/apps/gestion_accesos/routes/RutasGestionAccesos';

import { navigation as navegacionGestionAccesos } from '@/apps/gestion_accesos/routes/navegacion';

import { PATHS as PATHS_GESTION_ACCESOS } from '@/apps/gestion_accesos/routes/rutas';

// ==========================================
// REGISTRO CENTRAL DE APLICACIONES
// ==========================================

export const applications: Aplicacion[] = [
  // ==========================================
  // SUMINISTROS Y ASN
  // ==========================================

  {
    id: 'SUMINISTROS',

    name: 'Suministros y ASN',

    description: 'Consulta de Release, avisos de embarque y documentos logísticos.',

    basePath: '/suppliers',

    icon: LocalShippingOutlined,

    requiredPermission: 'suministros.access',

    routes: rutasSuministros,

    navigation: navegacionSuministros,
  },

  // ==========================================
  // GESTIÓN DE ACCESOS
  // ==========================================

  {
    id: 'GESTION_ACCESOS',

    name: 'Gestión de accesos',

    description:
      'Administración de usuarios, solicitudes, invitaciones, proveedores, roles y permisos.',

    basePath: PATHS_GESTION_ACCESOS.DASHBOARD,

    icon: AdminPanelSettingsOutlined,

    requiredPermission: 'gestion_accesos.access',

    routes: rutasGestionAccesos,

    navigation: navegacionGestionAccesos,
  },
];
