import { apiClient } from '@/core/api/apiClient';
import type { RolPortal, PermisoPortal, DatosRol } from '../tipos';
import type { UsuarioListado } from '../../usuarios/tipos';
const BASE = '/gestion-accesos';
export const consultarRoles = (signal?: AbortSignal) => apiClient.get<RolPortal[]>(`${BASE}/roles/`, { signal });
export const consultarPermisos = (signal?: AbortSignal) => apiClient.get<PermisoPortal[]>(`${BASE}/permisos/`, { signal });
export const crearRol = (datos: DatosRol) => apiClient.post<RolPortal>(`${BASE}/roles/`, datos);
export const actualizarRol = (id: number, datos: Omit<DatosRol, 'codigo'>) => apiClient.patch<RolPortal>(`${BASE}/roles/${id}/`, datos);
export const asignarRolUsuario = (usuarioId: number, rolId: number, activo: boolean) => apiClient.patch<UsuarioListado>(`${BASE}/usuarios/${usuarioId}/roles/`, { rol_id: rolId, activo });
