import { useCallback, useEffect, useState } from 'react';

import type { ReactNode } from 'react';

import { InteractionRequiredAuthError } from '@azure/msal-browser';

import type { AccountInfo } from '@azure/msal-browser';

import { ApiError } from '@/core/api/apiClient';

import { SessionContext } from './SessionContext';

import { obtenerSesion } from './session.service';

import type { EstadoSesion, RespuestaSesion } from './tipos';

// ==========================================
// CONFIGURACIÓN
// ==========================================

const INTERVALO_VALIDACION = 60_000;

interface SessionProviderProps {
  account: AccountInfo;
  children: ReactNode;
}

// ==========================================
// PROVIDER DE SESIÓN
// ==========================================

export default function SessionProvider({ account, children }: SessionProviderProps) {
  const [estado, setEstado] = useState<EstadoSesion>('cargando');

  const [sesion, setSesion] = useState<RespuestaSesion | null>(null);

  const [error, setError] = useState<string | null>(null);

  const [revision, setRevision] = useState(0);

  // ==========================================
  // RECARGAR SESIÓN
  // ==========================================

  const recargarSesion = useCallback(() => {
    setEstado('cargando');
    setSesion(null);
    setError(null);

    setRevision((anterior) => anterior + 1);
  }, []);

  // ==========================================
  // VALIDACIÓN CON DJANGO
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    let peticionEnCurso = false;

    async function validarSesion() {
      if (peticionEnCurso || controller.signal.aborted) {
        return;
      }

      peticionEnCurso = true;

      try {
        const respuesta = await obtenerSesion(account, controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        // Validar usuario.

        if (
          respuesta?.autenticado !== true ||
          !respuesta.usuario ||
          respuesta.usuario.is_active !== true
        ) {
          setSesion(null);

          setError('No tienes acceso autorizado al portal.');

          setEstado('denegado');

          return;
        }

        // Validar estructura de autorización.

        if (
          !Array.isArray(respuesta.aplicaciones) ||
          !Array.isArray(respuesta.roles) ||
          !Array.isArray(respuesta.permisos) ||
          !respuesta.permisos.every((permiso) => typeof permiso === 'string') ||
          !respuesta.roles.every((rol) => typeof rol === 'string') ||
          !respuesta.aplicaciones.every(
            (app) =>
              app &&
              typeof app.codigo === 'string' &&
              typeof app.nombre === 'string' &&
              typeof app.descripcion === 'string' &&
              Number.isFinite(app.orden),
          )
        ) {
          throw new Error('La respuesta de autorización no es válida.');
        }

        // Guardar sesión completa.

        setSesion(respuesta);

        setError(null);

        setEstado('autorizado');
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        // Limpiar todos los accesos anteriores.

        setSesion(null);

        if (err instanceof InteractionRequiredAuthError) {
          setEstado('requiere_interaccion');

          setError('Es necesario verificar nuevamente tu sesión de Microsoft.');

          return;
        }

        if (err instanceof ApiError) {
          if (err.status === 403) {
            setEstado('denegado');

            setError(err.message);

            return;
          }

          if (err.status === 401) {
            setEstado('requiere_interaccion');

            setError('No fue posible validar tu sesión. Inicia sesión nuevamente.');

            return;
          }
        }

        setEstado('error');

        setError('No fue posible verificar el acceso al portal. Inténtalo nuevamente.');

        console.error(
          '[SESSION] Error de validación:',
          err instanceof Error ? err.name : 'Error desconocido',
        );
      } finally {
        peticionEnCurso = false;
      }
    }

    // Primera validación.

    void validarSesion();

    // Validación periódica.

    const intervalo = window.setInterval(() => {
      void validarSesion();
    }, INTERVALO_VALIDACION);

    // Validación al recuperar el foco.

    function alRecuperarFoco() {
      void validarSesion();
    }

    window.addEventListener('focus', alRecuperarFoco);

    return () => {
      controller.abort();

      window.clearInterval(intervalo);

      window.removeEventListener('focus', alRecuperarFoco);
    };
  }, [account, revision]);

  // ==========================================
  // CONTEXTO COMPARTIDO
  // ==========================================

  const sesionAutorizada = estado === 'autorizado' ? sesion : null;

  return (
    <SessionContext.Provider
      value={{
        estado,

        usuario: sesionAutorizada?.usuario ?? null,

        aplicaciones: sesionAutorizada?.aplicaciones ?? [],

        roles: sesionAutorizada?.roles ?? [],

        permisos: sesionAutorizada?.permisos ?? [],

        error,

        recargarSesion,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}
