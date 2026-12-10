import { useEffect, useState } from 'react';

import { ApiError } from '@/core/api/apiClient';

import { consultarUsuarios, consultarResumenUsuarios } from '../services/usuarios.service';

import type {
  FiltrosUsuarios,
  ConsultaUsuarios,
  RespuestaUsuarios,
  ResumenUsuarios,
} from '../tipos';

// ==========================================
// CONFIGURACIÓN INICIAL
// ==========================================

const FILTROS_INICIALES: FiltrosUsuarios = {
  buscar: '',

  tipo_usuario: '',

  activo: '',
};

interface ResultadoConsulta {
  consulta: ConsultaUsuarios;

  listado: RespuestaUsuarios | null;

  resumen: ResumenUsuarios | null;

  error: string | null;
}

// ==========================================
// HOOK DE USUARIOS
// ==========================================

export function useUsuarios() {
  // Filtros que el usuario captura.

  const [filtros, setFiltros] = useState<FiltrosUsuarios>({
    ...FILTROS_INICIALES,
  });

  // Filtros enviados al backend.

  const [consulta, setConsulta] = useState<ConsultaUsuarios>({
    ...FILTROS_INICIALES,

    page: 1,

    page_size: 10,
  });

  const [resultado, setResultado] = useState<ResultadoConsulta | null>(null);

  // ========================================
  // CONSULTAR INFORMACIÓN
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    async function cargarInformacion() {
      try {
        const [listado, resumen] = await Promise.all([
          consultarUsuarios(consulta, controller.signal),

          consultarResumenUsuarios(controller.signal),
        ]);

        if (controller.signal.aborted) {
          return;
        }

        setResultado({
          consulta,

          listado,

          resumen,

          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        let mensaje = 'No fue posible consultar los usuarios. Inténtalo nuevamente.';

        if (err instanceof ApiError) {
          if (err.status === 403) {
            mensaje = 'No tienes autorización para consultar los usuarios.';
          } else if (err.status === 401) {
            mensaje = 'No fue posible validar tu sesión.';
          } else if (err.status === 404) {
            mensaje = 'La página solicitada no está disponible. Realiza una nueva búsqueda.';
          } else {
            mensaje = err.message;
          }
        }

        setResultado({
          consulta,

          listado: null,

          resumen: null,

          error: mensaje,
        });
      }
    }

    void cargarInformacion();

    return () => {
      controller.abort();
    };
  }, [consulta]);

  // ========================================
  // ACTUALIZAR FILTROS
  // ========================================

  function cambiarFiltro<K extends keyof FiltrosUsuarios>(
    campo: K,

    valor: FiltrosUsuarios[K],
  ) {
    setFiltros((anterior) => ({
      ...anterior,

      [campo]: valor,
    }));
  }

  // ========================================
  // BUSCAR
  // ========================================

  function buscar() {
    setConsulta((anterior) => ({
      ...anterior,

      ...filtros,

      page: 1,
    }));
  }

  // ========================================
  // LIMPIAR FILTROS
  // ========================================

  function limpiar() {
    setFiltros({
      ...FILTROS_INICIALES,
    });

    setConsulta((anterior) => ({
      ...anterior,

      ...FILTROS_INICIALES,

      page: 1,
    }));
  }

  // ========================================
  // CAMBIAR PÁGINA
  // ========================================

  function cambiarPagina(pagina: number) {
    setConsulta((anterior) => ({
      ...anterior,

      page: Math.max(1, pagina),
    }));
  }

  // ========================================
  // CAMBIAR REGISTROS POR PÁGINA
  // ========================================

  function cambiarTamanoPagina(cantidad: number) {
    setConsulta((anterior) => ({
      ...anterior,

      page: 1,

      page_size: cantidad,
    }));
  }

  // ========================================
  // ACTUALIZAR INFORMACIÓN
  // ========================================

  function actualizar() {
    setConsulta((anterior) => ({
      ...anterior,
    }));
  }

  // ========================================
  // RESULTADO DE LA CONSULTA ACTUAL
  // ========================================

  const resultadoActual = resultado?.consulta === consulta ? resultado : null;

  return {
    filtros,

    consulta,

    usuarios: resultadoActual?.listado?.results ?? [],

    total: resultadoActual?.listado?.count ?? 0,

    resumen: resultadoActual?.resumen ?? null,

    cargando: resultadoActual === null,

    error: resultadoActual?.error ?? null,

    cambiarFiltro,

    buscar,

    limpiar,

    cambiarPagina,

    cambiarTamanoPagina,

    actualizar,
  };
}
