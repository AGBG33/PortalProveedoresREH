import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { estadoRelease } from '../estadoRelease';
import { money } from '@/shared/utils/money';
import type { OrdenCompra } from '../tipos';
import { IndicadorEstatus } from '@/apps/suministros/components/IndicadorEstatus';
export default function FilasRelease({
  order: o,
  expanded,
  toggle,
  detail,
}: {
  order: OrdenCompra;
  expanded: boolean;
  toggle: () => void;
  detail: () => void;
}) {
  return (
    <>
      <TableRow hover selected={expanded}>
        <TableCell>
          <Button
            size="small"
            onClick={toggle}
            aria-expanded={expanded}
            sx={{ color: '#40551C', whiteSpace: 'nowrap' }}
          >
            {expanded ? '−' : '+'} {o.id}
          </Button>
        </TableCell>
        <TableCell>{o.date}</TableCell>
        <TableCell>{o.center}</TableCell>
        <TableCell>{o.positions.length}</TableCell>
        <TableCell>{money(o.total)}</TableCell>
        <TableCell>
          <IndicadorEstatus status={estadoRelease(o)} />
        </TableCell>
        <TableCell>
          <Button size="small" onClick={detail}>
            Ver detalle
          </Button>
        </TableCell>
      </TableRow>
      {expanded && (
        <TableRow>
          <TableCell colSpan={7} sx={{ bgcolor: '#F7F9F3', p: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.2 }}>
              Posiciones de la orden {o.id}
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {[
                    'Pos.',
                    'Material',
                    'Descripción',
                    'Solicitada',
                    'Suministrada',
                    'Pendiente',
                    'UM',
                    'Entrega',
                  ].map((h) => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {o.positions.map((p) => (
                  <TableRow key={p.id}>
                    {[
                      p.id,
                      p.material,
                      p.description,
                      p.requested,
                      p.supplied,
                      p.requested - p.supplied,
                      p.unit,
                      p.delivery,
                    ].map((v, i) => (
                      <TableCell key={i}>{v}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
