import { useEffect, useId, useState } from 'react';

import { Box, Button, Collapse, Stack, Typography } from '@mui/material';

import ExpandLessOutlined from '@mui/icons-material/ExpandLessOutlined';
import ExpandMoreOutlined from '@mui/icons-material/ExpandMoreOutlined';

import { Link, useLocation } from 'react-router-dom';

import type { Aplicacion } from '@/core/router/tipos';
import type { OpcionNavegacion } from './tipos';

interface MenuAplicacionProps {
  aplicacion: Aplicacion;
  onNavigate: () => void;
}

// ==========================================
// VALIDAR SI UNA OPCIÓN ESTÁ ACTIVA
// ==========================================

function esOpcionActiva(pathname: string, opcion: OpcionNavegacion): boolean {
  const excluida = opcion.excludePaths?.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (excluida) {
    return false;
  }

  if (opcion.exact !== false) {
    return pathname === opcion.path;
  }

  return pathname === opcion.path || pathname.startsWith(`${opcion.path}/`);
}

// ==========================================
// MENÚ REUTILIZABLE DE APLICACIÓN
// ==========================================

export default function MenuAplicacion({ aplicacion, onNavigate }: MenuAplicacionProps) {
  const { pathname } = useLocation();

  const contenidoId = useId();

  const IconoAplicacion = aplicacion.icon;

  // ==========================================
  // IDENTIFICAR LA APLICACIÓN ACTIVA
  // ==========================================

  const aplicacionActiva =
    pathname === aplicacion.basePath ||
    pathname.startsWith(`${aplicacion.basePath}/`) ||
    aplicacion.navigation.some((seccion) =>
      seccion.items.some((opcion) => esOpcionActiva(pathname, opcion)),
    );

  // ==========================================
  // ESTADO DEL MENÚ DESPLEGABLE
  // ==========================================

  const [expandido, setExpandido] = useState(aplicacionActiva);

  // Desplegar automáticamente el módulo
  // cuando se navega a una de sus pantallas.

  useEffect(() => {
    if (aplicacionActiva) {
      setExpandido(true);
    }
  }, [pathname, aplicacionActiva]);

  function alternarMenu() {
    setExpandido((anterior) => !anterior);
  }

  // ==========================================
  // RENDERIZADO DE LA APLICACIÓN
  // ==========================================

  return (
    <Box>
      {/* ENCABEZADO DESPLEGABLE DEL MÓDULO */}

      <Button
        onClick={alternarMenu}
        fullWidth

        startIcon={<IconoAplicacion fontSize="small" />}

        aria-expanded={expandido}
        aria-controls={contenidoId}

        sx={{
          justifyContent: 'flex-start',
          textAlign: 'left',
          px: 1.4,
          py: 1.4,
          minHeight: 46,
          borderRadius: 1.5,

          color: aplicacionActiva ? '#40551C' : 'text.primary',

          bgcolor: aplicacionActiva ? '#E6EFCF' : 'transparent',

          fontWeight: 700,

          '&:hover': {
            bgcolor: '#F0F4E7',
          },
        }}
      >
        <Typography
          component="span"
          variant="body2"
          sx={{
            flex: 1,
            fontWeight: 700,
            textAlign: 'left',
          }}
        >
          {aplicacion.name}
        </Typography>

        {expandido ? (
          <ExpandLessOutlined fontSize="small" />
        ) : (
          <ExpandMoreOutlined fontSize="small" />
        )}
      </Button>

      {/* CONTENIDO DESPLEGABLE */}

      <Collapse in={expandido} timeout="auto">
        <Stack
          id={contenidoId}
          spacing={1}
          sx={{
            ml: 2,
            pl: 1,
            mt: 1,
            mb: 1,
            borderLeft: '1px solid',
            borderColor: 'divider',
          }}
        >
          {aplicacion.navigation.map((seccion) => (
            <Box key={seccion.id}>
              {/* TÍTULO DE LA SECCIÓN */}

              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  px: 1,
                  mt: 1.5,
                  mb: 1,
                  color: 'text.secondary',
                  fontWeight: 700,
                  fontSize: '0.65rem',
                  letterSpacing: '0.08em',
                }}
              >
                {seccion.title}
              </Typography>

              {/* OPCIONES DEL MÓDULO */}

              <Stack spacing={0.5}>
                {seccion.items.map((opcion) => {
                  const Icono = opcion.icon;

                  const activo = esOpcionActiva(pathname, opcion);

                  return (
                    <Button
                      key={opcion.id}
                      component={Link}
                      to={opcion.path}
                      onClick={onNavigate}

                      startIcon={<Icono fontSize="small" />}

                      aria-current={activo ? 'page' : undefined}

                      fullWidth

                      sx={{
                        justifyContent: 'flex-start',

                        textAlign: 'left',
                        py: 1.1,
                        px: 1,
                        minHeight: 40,

                        fontSize: '0.78rem',

                        color: activo ? '#40551C' : 'text.primary',

                        bgcolor: activo ? '#E6EFCF' : 'transparent',

                        fontWeight: activo ? 700 : 500,

                        '&:hover': {
                          bgcolor: '#F0F4E7',
                        },
                      }}
                    >
                      {opcion.label}
                    </Button>
                  );
                })}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Collapse>
    </Box>
  );
}
