import { rutasPortalProveedores } from '@/apps/portal-proveedores/routes/RutasPortalProveedores';
export const applications = [
  {
    id: 'supplier-portal',
    name: 'Portal de proveedores',
    basePath: '/suppliers',
    requiredPermission: 'supplier_portal.access',
    routes: rutasPortalProveedores,
  },
];
