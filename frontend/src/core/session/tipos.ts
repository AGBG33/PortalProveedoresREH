export interface UsuarioSesion {
  id: number;

  username: string;
  email: string;

  first_name: string;
  last_name: string;

  nombre_completo: string;

  tipo_usuario: 'INTERNO' | 'EXTERNO';

  is_active: boolean;
}

// ==========================================
// APLICACIONES AUTORIZADAS
// ==========================================

export interface AplicacionSesion {
  codigo: string;
  nombre: string;
  descripcion: string;
  orden: number;
}

// ==========================================
// RESPUESTA DEL BACKEND
// ==========================================

export interface RespuestaSesion {
  autenticado: boolean;

  usuario: UsuarioSesion;

  aplicaciones: AplicacionSesion[];

  roles: string[];

  permisos: string[];
}

// ==========================================
// ESTADOS DE SESIÓN
// ==========================================

export type EstadoSesion =
  'cargando' | 'autorizado' | 'denegado' | 'requiere_interaccion' | 'error';

// ==========================================
// CONTEXTO DE SESIÓN
// ==========================================

export interface ContextoSesion {
  estado: EstadoSesion;

  usuario: UsuarioSesion | null;

  aplicaciones: AplicacionSesion[];

  roles: string[];

  permisos: string[];

  error: string | null;

  recargarSesion: () => void;
}
