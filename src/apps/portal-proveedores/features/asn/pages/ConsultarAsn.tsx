import { useFilters } from '@/shared/hooks/useFilters';
import { FilterPanel } from '@/shared/components/FilterPanel';
import { emptyFilters, filtrarEmbarques } from '../services/asn.service';
import { asnDetailPath, asnEditPath } from '@/apps/portal-proveedores/routes/rutas';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { PageHeader, Panel, Field } from '@/shared/components/PortalUI';
import { IndicadorEstatus } from '@/apps/portal-proveedores/components/IndicadorEstatus';
import { useEmbarques } from '@/apps/portal-proveedores/features/asn/hooks/useEmbarques';
import { PATHS } from '@/apps/portal-proveedores/routes/rutas';
export default function ConsultarAsn() {
  const { shipments } = useEmbarques();
  const { draft, filters, update, search, clear } = useFilters(emptyFilters);
  const rows = filtrarEmbarques(shipments, filters);
  const field = (
    k: keyof typeof emptyFilters,
    label: string,
    options?: string[],
    type?: string,
  ) => (
    <Field
      label={label}
      value={draft[k]}
      onChange={(v) => update(k, v)}
      options={options}
      type={type}
    />
  );
  return (
    <>
      <PageHeader
        title="Consultar ASN"
        description="Seguimiento de avisos anticipados de embarque."
        action={
          <Button variant="contained" component={Link} to={PATHS.ASN.CREATE}>
            Crear ASN
          </Button>
        }
      />
      <FilterPanel onSearch={search} onClear={clear}>
        {field('id', 'Número de ASN')}
        {field('order', 'Orden de compra')}
        {field('material', 'Material')}
        {field('company', 'Sociedad', ['1000'])}
        {field('center', 'Centro', ['1000 - Celaya', '2000 - Monterrey'])}
        {field('date', 'Fecha de embarque', undefined, 'date')}
        {field('arrival', 'Llegada estimada', undefined, 'date')}
        {field('status', 'Estatus', ['Pendiente de confirmación', 'Contabilizado'])}
      </FilterPanel>
      <Panel title="Avisos de envío (ASN)">
        <TableContainer>
          <Table size="small" sx={{ minWidth: 880 }}>
            <TableHead>
              <TableRow>
                {[
                  'Número de ASN',
                  'Fecha',
                  'Órdenes',
                  'Posiciones',
                  'Centro',
                  'Estatus',
                  'Acciones',
                ].map((h) => (
                  <TableCell key={h}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((s) => (
                <TableRow key={s.id} hover>
                  <TableCell>{s.id}</TableCell>
                  <TableCell>{s.date}</TableCell>
                  <TableCell>{[...new Set(s.lines.map((l) => l.orderId))].join(', ')}</TableCell>
                  <TableCell>{s.lines.length}</TableCell>
                  <TableCell>{s.center}</TableCell>
                  <TableCell>
                    <IndicadorEstatus status={s.status} />
                  </TableCell>
                  <TableCell>
                    <Button size="small" component={Link} to={asnDetailPath(s.id)}>
                      Visualizar
                    </Button>
                    {s.status !== 'Contabilizado' && (
                      <Button size="small" component={Link} to={asnEditPath(s.id)}>
                        Editar
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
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
          {rows.length} avisos encontrados
        </Typography>
      </Panel>
    </>
  );
}
