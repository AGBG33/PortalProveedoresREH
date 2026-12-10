export interface PermisoPortal {
  id: number; codigo: string; nombre: string; descripcion: string;
  activo: boolean; aplicacion: string; aplicacion_nombre: string; aplicacion_activa: boolean;
}
export interface RolPortal {
  id: number; codigo: string; nombre: string; descripcion: string; activo: boolean;
  protegido: boolean; permisos: PermisoPortal[]; usuarios_asignados: number;
}
export interface DatosRol {
  codigo: string; nombre: string; descripcion: string; activo: boolean; permiso_ids: number[];
}
