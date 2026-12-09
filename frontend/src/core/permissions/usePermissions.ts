import { useSession } from '@/core/session/useSession';

import { applications } from '@/core/router/appRegistry';

// ==========================================
// HOOK CENTRALIZADO DE AUTORIZACIÓN
// ==========================================

export function usePermissions() {
  const { estado, aplicaciones, roles, permisos } = useSession();

  const autorizado = estado === 'autorizado';

  const permisosUsuario = new Set(autorizado ? permisos : []);

  const aplicacionesUsuario = new Set(autorizado ? aplicaciones.map((app) => app.codigo) : []);

  // ==========================================
  // VALIDAR PERMISO INDIVIDUAL
  // ==========================================

  function tienePermiso(codigo: string): boolean {
    return autorizado && permisosUsuario.has(codigo);
  }

  // ==========================================
  // VALIDAR TODOS LOS PERMISOS
  // ==========================================

  function tienePermisos(codigos: string[]): boolean {
    return autorizado && codigos.length > 0 && codigos.every(tienePermiso);
  }

  // ==========================================
  // VALIDAR ALGÚN PERMISO
  // ==========================================

  function tieneAlgunPermiso(codigos: string[]): boolean {
    return autorizado && codigos.some(tienePermiso);
  }

  // ==========================================
  // VALIDAR ACCESO A UNA APLICACIÓN
  // ==========================================

  function tieneAplicacion(codigo: string): boolean {
    return autorizado && aplicacionesUsuario.has(codigo);
  }

  // ==========================================
  // VALIDAR ROL
  // ==========================================

  function tieneRol(codigo: string): boolean {
    return autorizado && roles.includes(codigo);
  }

  // ==========================================
  // APLICACIONES Y NAVEGACIÓN AUTORIZADAS
  // ==========================================

  const aplicacionesDisponibles = applications

    .filter((app) => tieneAplicacion(app.id) && tienePermiso(app.requiredPermission))

    .map((app) => {
      const datosBackend = aplicaciones.find((item) => item.codigo === app.id);

      return {
        ...app,

        name: datosBackend?.nombre ?? app.name,

        description: datosBackend?.descripcion ?? app.description,

        navigation: app.navigation

          .map((seccion) => ({
            ...seccion,

            items: seccion.items.filter(
              (opcion) =>
                Boolean(opcion.requiredPermission) && tienePermiso(opcion.requiredPermission!),
            ),
          }))

          .filter((seccion) => seccion.items.length > 0),
      };
    })

    .sort((a, b) => {
      const ordenA = aplicaciones.find((app) => app.codigo === a.id)?.orden ?? 0;

      const ordenB = aplicaciones.find((app) => app.codigo === b.id)?.orden ?? 0;

      return ordenA - ordenB;
    });

  return {
    aplicacionesDisponibles,

    roles,

    permisos,

    tienePermiso,

    tienePermisos,

    tieneAlgunPermiso,

    tieneAplicacion,

    tieneRol,
  };
}
