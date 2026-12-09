import type { AccountInfo } from '@azure/msal-browser';

import { obtenerTokenApi } from '@/core/auth/token.service';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ==========================================
// ERROR PERSONALIZADO DE LA API
// ==========================================

export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);

    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// ==========================================
// CONFIGURACIÓN DE PETICIONES
// ==========================================

interface ApiRequestOptions extends RequestInit {
  account?: AccountInfo;
}

// ==========================================
// CLIENTE HTTP CENTRALIZADO
// ==========================================

export async function apiRequest<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error('No se ha configurado VITE_API_BASE_URL.');
  }

  const { account, ...requestOptions } = options;

  // Construir URL de nuestra API.

  const baseUrl = API_BASE_URL.replace(/\/+$/, '');

  const ruta = endpoint.replace(/^\/+/, '');

  const url = `${baseUrl}/${ruta}`;

  // Obtener token de Microsoft.

  const token = await obtenerTokenApi(account);

  requestOptions.signal?.throwIfAborted();

  const headers = new Headers(requestOptions.headers);

  headers.set('Authorization', `Bearer ${token}`);

  headers.set('Accept', 'application/json');

  if (
    requestOptions.body &&
    !(requestOptions.body instanceof FormData) &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json');
  }

  // Ejecutar petición.

  const respuesta = await fetch(url, {
    ...requestOptions,
    headers,
    cache: 'no-store',
    redirect: 'error',
  });

  const texto = await respuesta.text();

  let datos: unknown = null;

  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      datos = texto;
    }
  }

  // Procesar errores HTTP.

  if (!respuesta.ok) {
    let mensaje = `Error HTTP ${respuesta.status}`;

    if (
      typeof datos === 'object' &&
      datos !== null &&
      'detail' in datos &&
      typeof datos.detail === 'string'
    ) {
      mensaje = datos.detail;
    }

    throw new ApiError(mensaje, respuesta.status, datos);
  }

  return datos as T;
}

// ==========================================
// MÉTODOS HTTP
// ==========================================

export const apiClient = {
  get<T>(endpoint: string, options: ApiRequestOptions = {}) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'GET',
    });
  },

  post<T>(endpoint: string, body: unknown, options: ApiRequestOptions = {}) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  put<T>(endpoint: string, body: unknown, options: ApiRequestOptions = {}) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  patch<T>(endpoint: string, body: unknown, options: ApiRequestOptions = {}) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  delete<T>(endpoint: string, options: ApiRequestOptions = {}) {
    return apiRequest<T>(endpoint, {
      ...options,
      method: 'DELETE',
    });
  },
};
