import { useFilters } from '@/shared/hooks/useFilters';
import { FilterPanel } from '@/shared/components/FilterPanel';
import {
  emptyFilters,
  filtrarOrdenesCompra,
  obtenerOrdenesCompra,
} from '../services/ordenesCompra.service';
import FilasOrden from '../components/FilasOrden';
import DialogoDetalleOrden from '../components/DialogoDetalleOrden';
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import type { OrdenCompra } from '../tipos';
import { PageHeader, Panel, Field } from '@/shared/components/PortalUI';
export default function ConsultarOrdenesCompra() {
  const { draft, filters, update, search, clear } = useFilters(emptyFilters);
  const [expanded, setExpanded] = useState('');
  const [detail, setDetail] = useState<OrdenCompra | null>(null);
  const orders = obtenerOrdenesCompra();
  const rows = filtrarOrdenesCompra(orders, filters);
  const field = (
    key: keyof typeof emptyFilters,
    label: string,
    options?: string[],
    type?: string,
  ) => (
    <Field
      label={label}
      value={draft[key]}
      onChange={(v) => update(key, v)}
      options={options}
      type={type}
    />
  );
  return (
    <>
      <PageHeader
        title="Consulta de release"
        description="Consulta los documentos de abastecimiento y sus posiciones."
      />
      <FilterPanel onSearch={search} onClear={clear}>
        {field('id', 'Número de PO')}
        {field('material', 'Material')}
        {field('date', 'Fecha del documento', undefined, 'date')}
        {field('company', 'Sociedad', ['1000'])}
        {field('center', 'Centro', ['1000 - Celaya', '2000 - Monterrey'])}
        {field('group', 'Grupo de compras', ['001', '002'])}
        {field('terms', 'Condiciones de pago', ['30 días', '60 días'])}
        {field('status', 'Estatus de suministro', ['Abierta', 'Parcial', 'Completada'])}
      </FilterPanel>
      <Panel title="Órdenes de compra">
        <TableContainer>
          <Table size="small" sx={{ minWidth: 820 }}>
            <TableHead>
              <TableRow>
                {[
                  'Orden de compra',
                  'Fecha',
                  'Centro',
                  'Posiciones',
                  'Importe total',
                  'Estatus',
                  'Acciones',
                ].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((o) => (
                <FilasOrden
                  key={o.id}
                  order={o}
                  expanded={expanded === o.id}
                  toggle={() => setExpanded(expanded === o.id ? '' : o.id)}
                  detail={() => setDetail(o)}
                />
              ))}
              {!rows.length && (
                <TableRow>
                  <TableCell colSpan={7}>Sin resultados.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
          {rows.length} registros encontrados
        </Typography>
      </Panel>
      <DialogoDetalleOrden detail={detail} onClose={() => setDetail(null)} />
    </>
  );
}
