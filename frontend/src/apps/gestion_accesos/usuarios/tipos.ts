export type TipoUsuario = 'INTERNO' | 'EXTERNO';

// ==========================================
// ROLES ASIGNADOS
// ==========================================

export interface RolUsuario {
  id: number;

  codigo: string;

  nombre: string;

  activo: boolean;

  rol_activo: boolean;
}

// ==========================================
// USUARIO DEL LISTADO
// ==========================================

export interface UsuarioListado {
  id: number;

  username: string;

  email: string;

  first_name: string;

  last_name: string;

  nombre_completo: string;

  tipo_usuario: TipoUsuario;

  is_active: boolean;

  microsoft_vinculado: boolean;

  roles: RolUsuario[];

  date_joined: string;

  last_login: string | null;

  updated_at: string;
}

// ==========================================
// FILTROS
// ==========================================

export interface FiltrosUsuarios {
  buscar: string;

  tipo_usuario: '' | TipoUsuario;

  activo: '' | 'true' | 'false';
}

// ==========================================
// PARÁMETROS DE CONSULTA
// ==========================================

export interface ConsultaUsuarios extends FiltrosUsuarios {
  page: number;

  page_size: number;
}

// ==========================================
// RESPUESTA PAGINADA
// ==========================================

export interface RespuestaUsuarios {
  count: number;

  page: number;

  page_size: number;

  total_pages: number;

  next: string | null;

  previous: string | null;

  results: UsuarioListado[];
}

// ==========================================
// INDICADORES GENERALES
// ==========================================

export interface ResumenUsuarios {
  total: number;

  activos: number;

  inactivos: number;

  internos: number;

  externos: number;

  vinculados: number;
}
