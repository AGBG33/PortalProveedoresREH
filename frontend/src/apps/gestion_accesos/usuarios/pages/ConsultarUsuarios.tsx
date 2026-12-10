import { useState } from 'react';

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';

import PeopleOutlineOutlined from '@mui/icons-material/PeopleOutlineOutlined';
import PersonOutlineOutlined from '@mui/icons-material/PersonOutlineOutlined';
import HowToRegOutlined from '@mui/icons-material/HowToRegOutlined';
import BusinessOutlined from '@mui/icons-material/BusinessOutlined';
import PersonOffOutlined from '@mui/icons-material/PersonOffOutlined';
import RefreshOutlined from '@mui/icons-material/RefreshOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import LinkOutlined from '@mui/icons-material/LinkOutlined';
import LinkOffOutlined from '@mui/icons-material/LinkOffOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';

import { useUsuarios } from '../hooks/useUsuarios';

import type { FiltrosUsuarios } from '../tipos';

import DetalleUsuarioDialog from '../components/DetalleUsuarioDialog';

// ==========================================
// OBTENER INICIALES
// ==========================================

function obtenerIniciales(nombre: string) {
  return (
    nombre
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0).toUpperCase())
      .join('') || 'U'
  );
}

// ==========================================
// PANTALLA DE USUARIOS
// ==========================================

export default function ConsultarUsuarios() {
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<number | null>(null);

  const {
    filtros,
    consulta,
    usuarios,
    total,
    resumen,
    cargando,
    error,
    cambiarFiltro,
    buscar,
    limpiar,
    cambiarPagina,
    cambiarTamanoPagina,
    actualizar,
  } = useUsuarios();

  // ========================================
  // INDICADORES
  // ========================================

  const indicadores = [
    {
      titulo: 'Total de usuarios',
      valor: resumen?.total,
      icono: PeopleOutlineOutlined,
      fondo: '#E6EFCF',
      color: '#40551C',
    },
    {
      titulo: 'Usuarios activos',
      valor: resumen?.activos,
      icono: HowToRegOutlined,
      fondo: '#E6EFCF',
      color: '#40551C',
    },
    {
      titulo: 'Usuarios internos',
      valor: resumen?.internos,
      icono: PersonOutlineOutlined,
      fondo: '#E8EDF3',
      color: '#42566E',
    },
    {
      titulo: 'Usuarios externos',
      valor: resumen?.externos,
      icono: BusinessOutlined,
      fondo: '#F2E1EB',
      color: '#A51C65',
    },
    {
      titulo: 'Deshabilitados',
      valor: resumen?.inactivos,
      icono: PersonOffOutlined,
      fondo: '#FCE8E6',
      color: '#B42318',
    },
  ];

  return (
    <Stack spacing={3}>
      {/* ====================================
          ENCABEZADO
          ==================================== */}

      <Stack
        direction={{
          xs: 'column',
          sm: 'row',
        }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: {
            xs: 'stretch',
            sm: 'center',
          },
        }}
      >
        <Box>
          <Typography variant="caption" color="text.secondary">
            Gestión de accesos / Usuarios
          </Typography>

          <Typography variant="h3" sx={{ mt: 1, mb: 1 }}>
            Usuarios
          </Typography>

          <Typography color="text.secondary">
            Consulta y administra los usuarios registrados en el portal.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshOutlined />}
          onClick={actualizar}
          disabled={cargando}
        >
          Actualizar
        </Button>
      </Stack>

      {/* ====================================
          INDICADORES GENERALES
          ==================================== */}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
            xl: 'repeat(5, minmax(0, 1fr))',
          },
          gap: 2,
        }}
      >
        {indicadores.map((indicador) => {
          const Icono = indicador.icono;

          return (
            <Card key={indicador.titulo} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={1.5}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: 2,
                      bgcolor: indicador.fondo,
                      color: indicador.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icono />
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    {indicador.titulo}
                  </Typography>

                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {indicador.valor ?? '—'}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* ====================================
          FILTROS DE BÚSQUEDA
          ==================================== */}

      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Stack
          component="form"
          spacing={3}
          onSubmit={(evento) => {
            evento.preventDefault();
            buscar();
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Filtros de búsqueda
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: '2fr 1fr 1fr',
              },
              gap: 2,
            }}
          >
            {/* BÚSQUEDA POR NOMBRE O CORREO */}

            <TextField
              label="Buscar usuario"
              placeholder="Nombre o correo electrónico"
              size="small"
              fullWidth
              value={filtros.buscar}
              onChange={(evento) => cambiarFiltro('buscar', evento.target.value)}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                htmlInput: {
                  maxLength: 150,
                },
              }}
            />

            {/* TIPO DE USUARIO */}

            <TextField
              select
              label="Tipo de usuario"
              size="small"
              fullWidth
              value={filtros.tipo_usuario}
              onChange={(evento) =>
                cambiarFiltro(
                  'tipo_usuario',
                  evento.target.value as FiltrosUsuarios['tipo_usuario'],
                )
              }
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                select: {
                  displayEmpty: true,
                },
              }}
            >
              <MenuItem value="">Todos</MenuItem>

              <MenuItem value="INTERNO">Interno</MenuItem>

              <MenuItem value="EXTERNO">Externo</MenuItem>
            </TextField>

            {/* ESTADO DEL USUARIO */}

            <TextField
              select
              label="Estado"
              size="small"
              fullWidth
              value={filtros.activo}
              onChange={(evento) =>
                cambiarFiltro('activo', evento.target.value as FiltrosUsuarios['activo'])
              }
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                select: {
                  displayEmpty: true,
                },
              }}
            >
              <MenuItem value="">Todos</MenuItem>

              <MenuItem value="true">Activo</MenuItem>

              <MenuItem value="false">Deshabilitado</MenuItem>
            </TextField>
          </Box>

          {/* BOTONES DE BÚSQUEDA */}

          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: 'flex-end',
            }}
          >
            <Button type="button" onClick={limpiar}>
              Limpiar
            </Button>

            <Button type="submit" variant="contained" startIcon={<SearchOutlined />}>
              Buscar
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* ====================================
          MENSAJE DE ERROR
          ==================================== */}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={actualizar}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {/* ====================================
          LISTADO DE USUARIOS
          ==================================== */}

      <Paper
        variant="outlined"
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 3 }}>
          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Listado de usuarios
            </Typography>

            {!cargando && !error && (
              <Chip
                label={total === 1 ? '1 registro' : `${total} registros`}
                size="small"
                variant="outlined"
              />
            )}
          </Stack>
        </Box>

        {/* ESTADO DE CARGA */}

        {cargando && (
          <Stack
            spacing={2}
            sx={{
              alignItems: 'center',
              py: 7,
            }}
          >
            <CircularProgress size={32} />

            <Typography variant="body2" color="text.secondary">
              Consultando usuarios...
            </Typography>
          </Stack>
        )}

        {/* TABLA DE USUARIOS */}

        {!cargando && !error && (
          <>
            <TableContainer>
              <Table size="small" sx={{ minWidth: 1000 }}>
                <TableHead>
                  <TableRow
                    sx={{
                      bgcolor: 'action.hover',
                    }}
                  >
                    <TableCell>USUARIO</TableCell>

                    <TableCell>TIPO</TableCell>

                    <TableCell>ROLES ASIGNADOS</TableCell>

                    <TableCell>MICROSOFT</TableCell>

                    <TableCell>ESTADO</TableCell>

                    <TableCell align="right">ACCIONES</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {usuarios.map((usuario) => (
                    <TableRow key={usuario.id} hover>
                      {/* USUARIO */}

                      <TableCell sx={{ py: 2 }}>
                        <Stack
                          direction="row"
                          spacing={1.5}
                          sx={{
                            alignItems: 'center',
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 38,
                              height: 38,
                              bgcolor: '#F2DCE9',
                              color: '#A51C65',
                              fontSize: 14,
                            }}
                          >
                            {obtenerIniciales(usuario.nombre_completo)}
                          </Avatar>

                          <Box>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                              }}
                            >
                              {usuario.nombre_completo}
                            </Typography>

                            <Typography variant="caption" color="text.secondary">
                              {usuario.email || usuario.username}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>

                      {/* TIPO */}

                      <TableCell>
                        <Chip
                          size="small"
                          variant="outlined"
                          label={usuario.tipo_usuario === 'INTERNO' ? 'Interno' : 'Externo'}
                        />
                      </TableCell>

                      {/* ROLES ASIGNADOS */}

                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={0}
                          useFlexGap
                          sx={{
                            flexWrap: 'wrap',
                            gap: 0.75,
                            maxWidth: 320,
                          }}
                        >
                          {usuario.roles.length === 0 && (
                            <Typography variant="caption" color="text.secondary">
                              Sin roles asignados
                            </Typography>
                          )}

                          {usuario.roles.map((rol) => {
                            const activo = rol.activo && rol.rol_activo;

                            return (
                              <Chip
                                key={rol.id}
                                size="small"
                                label={activo ? rol.nombre : `${rol.nombre} (inactivo)`}
                                variant={activo ? 'filled' : 'outlined'}
                                sx={{
                                  bgcolor: activo ? '#E6EFCF' : 'transparent',
                                  color: activo ? '#40551C' : 'text.secondary',
                                  fontSize: 11,
                                }}
                              />
                            );
                          })}
                        </Stack>
                      </TableCell>

                      {/* VINCULACIÓN MICROSOFT */}

                      <TableCell>
                        <Chip
                          size="small"
                          variant="outlined"
                          icon={
                            usuario.microsoft_vinculado ? <LinkOutlined /> : <LinkOffOutlined />
                          }
                          color={usuario.microsoft_vinculado ? 'success' : 'default'}
                          label={usuario.microsoft_vinculado ? 'Vinculado' : 'Sin vincular'}
                        />
                      </TableCell>

                      {/* ESTADO */}

                      <TableCell>
                        <Chip
                          size="small"
                          label={usuario.is_active ? 'Activo' : 'Deshabilitado'}
                          sx={{
                            bgcolor: usuario.is_active ? '#E6EFCF' : '#FCE8E6',
                            color: usuario.is_active ? '#40551C' : '#B42318',
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>

                      {/* ACCIONES */}

                      <TableCell align="right">
                        <Button
                          size="small"
                          startIcon={<VisibilityOutlined />}
                          onClick={() => setUsuarioSeleccionado(usuario.id)}
                          sx={{
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Ver detalle
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}

                  {/* SIN RESULTADOS */}

                  {usuarios.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6}>
                        <Stack
                          spacing={1.5}
                          sx={{
                            alignItems: 'center',
                            textAlign: 'center',
                            py: 6,
                          }}
                        >
                          <PeopleOutlineOutlined
                            sx={{
                              fontSize: 48,
                              color: 'text.secondary',
                            }}
                          />

                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            No se encontraron usuarios
                          </Typography>

                          <Typography variant="body2" color="text.secondary">
                            Intenta modificar los filtros de búsqueda.
                          </Typography>

                          <Button onClick={limpiar} size="small">
                            Limpiar filtros
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* PAGINACIÓN */}

            <TablePagination
              component="div"
              count={total}
              page={consulta.page - 1}
              rowsPerPage={consulta.page_size}
              rowsPerPageOptions={[10, 20, 50, 100]}
              onPageChange={(_, pagina) => {
                cambiarPagina(pagina + 1);
              }}
              onRowsPerPageChange={(evento) => {
                cambiarTamanoPagina(Number(evento.target.value));
              }}
              labelRowsPerPage="Filas por página:"
              labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
              getItemAriaLabel={(tipo) => {
                switch (tipo) {
                  case 'first':
                    return 'Primera página';
                  case 'last':
                    return 'Última página';
                  case 'next':
                    return 'Página siguiente';
                  case 'previous':
                    return 'Página anterior';
                  default:
                    return 'Cambiar página';
                }
              }}
            />
          </>
        )}
      </Paper>

      {/* ====================================
          DIÁLOGO DE DETALLE DEL USUARIO
          ==================================== */}

      {usuarioSeleccionado !== null && (
        <DetalleUsuarioDialog
          key={usuarioSeleccionado}
          usuarioId={usuarioSeleccionado}
          onClose={() => setUsuarioSeleccionado(null)}
          onActualizado={actualizar}
        />
      )}
    </Stack>
  );
}
