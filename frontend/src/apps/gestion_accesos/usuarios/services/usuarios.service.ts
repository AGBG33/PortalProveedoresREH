import { apiClient } from '@/core/api/apiClient';

import type {
  ConsultaUsuarios,
  RespuestaUsuarios,
  ResumenUsuarios,
  UsuarioListado,
} from '../tipos';

const ENDPOINT = '/gestion-accesos/usuarios/';

// ==========================================
// CONSULTAR USUARIOS
// ==========================================

export async function consultarUsuarios(
  consulta: ConsultaUsuarios,
  signal?: AbortSignal,
): Promise<RespuestaUsuarios> {
  const parametros = new URLSearchParams();

  parametros.set('page', String(consulta.page));

  parametros.set('page_size', String(consulta.page_size));

  if (consulta.buscar.trim()) {
    parametros.set('buscar', consulta.buscar.trim());
  }

  if (consulta.tipo_usuario !== '') {
    parametros.set('tipo_usuario', consulta.tipo_usuario);
  }

  if (consulta.activo !== '') {
    parametros.set('activo', consulta.activo);
  }

  return apiClient.get<RespuestaUsuarios>(`${ENDPOINT}?${parametros.toString()}`, { signal });
}

// ==========================================
// CONSULTAR RESUMEN
// ==========================================

export function consultarResumenUsuarios(signal?: AbortSignal) {
  return apiClient.get<ResumenUsuarios>(`${ENDPOINT}resumen/`, { signal });
}

// ==========================================
// CONSULTAR DETALLE
// ==========================================

export function consultarDetalleUsuario(id: number, signal?: AbortSignal) {
  return apiClient.get<UsuarioListado>(`${ENDPOINT}${id}/`, { signal });
}

// ==========================================
// ACTUALIZAR DATOS
// ==========================================

export function actualizarUsuario(
  id: number,
  datos: {
    first_name: string;
    last_name: string;
  },
) {
  return apiClient.patch<UsuarioListado>(`${ENDPOINT}${id}/`, datos);
}

// ==========================================
// CAMBIAR ESTADO
// ==========================================

export function cambiarEstadoUsuario(id: number, activo: boolean) {
  return apiClient.patch<UsuarioListado>(`${ENDPOINT}${id}/estado/`, {
    is_active: activo,
  });
}
