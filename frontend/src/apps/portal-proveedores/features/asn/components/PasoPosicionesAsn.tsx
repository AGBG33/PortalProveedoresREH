import { Fragment } from 'react';
import {
  Alert,
  Box,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { Panel, Field } from '@/shared/components/PortalUI';
import { filterGrid } from '@/shared/components/portalStyles';
import type { useFormularioAsn } from '../hooks/useFormularioAsn';
import { key } from '../hooks/useFormularioAsn';
type Wizard = ReturnType<typeof useFormularioAsn>;
export default function PasoPosicionesAsn({ wizard }: { wizard: Wizard }) {
  const { f, setF, rows, lines, setLines, packages, update, centers } = wizard;
  return (
    <Panel title="Selecciona órdenes y posiciones">
      <Box sx={filterGrid}>
        <Field label="Buscar PO" value={f.order} onChange={(v) => setF({ ...f, order: v })} />
        <Field
          label="Código o descripción"
          value={f.material}
          onChange={(v) => setF({ ...f, material: v })}
        />
        <Field
          label="Centro"
          value={f.center}
          onChange={(v) => setF({ ...f, center: v })}
          options={['1000 - Celaya', '2000 - Monterrey']}
        />
        <Field
          label="Fecha de entrega"
          value={f.delivery}
          onChange={(v) => setF({ ...f, delivery: v })}
          type="date"
        />
      </Box>
      <TableContainer sx={{ mt: 2 }}>
        <Table size="small" sx={{ minWidth: 950 }}>
          <TableHead>
            <TableRow>
              {[
                'Selección',
                'Orden / Pos.',
                'Material',
                'Descripción',
                'Solicitada',
                'Suministrada',
                'Pendiente',
                'A embarcar',
                'UM',
              ].map((h) => (
                <TableCell key={h}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((p, index) => {
              const selected = lines.find((l) => key(l) === key(p));
              return (
                <Fragment key={key(p)}>
                  {(index === 0 || rows[index - 1].orderId !== p.orderId) && (
                    <TableRow>
                      <TableCell
                        colSpan={9}
                        sx={{ bgcolor: '#EFF4E3', color: '#40551C', fontWeight: 700 }}
                      >
                        PO {p.orderId} · {p.center}
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow hover selected={!!selected}>
                    <TableCell>
                      <Checkbox
                        checked={!!selected}
                        onChange={(_, checked) =>
                          setLines((old) =>
                            checked
                              ? [
                                  ...old,
                                  {
                                    ...p,
                                    quantity: p.requested - p.supplied,
                                    packageId: packages[0]?.id ?? '',
                                  },
                                ]
                              : old.filter((l) => key(l) !== key(p)),
                          )
                        }
                      />
                    </TableCell>
                    {[
                      `${p.orderId} / ${p.id}`,
                      p.material,
                      p.description,
                      p.requested,
                      p.supplied,
                      p.requested - p.supplied,
                    ].map((v, i) => (
                      <TableCell key={i}>{v}</TableCell>
                    ))}
                    <TableCell>
                      <TextField
                        type="number"
                        value={selected?.quantity ?? ''}
                        disabled={!selected}
                        onChange={(e) => update(key(p), { quantity: Number(e.target.value) })}
                        sx={{ width: 100 }}
                      />
                    </TableCell>
                    <TableCell>{p.unit}</TableCell>
                  </TableRow>
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {centers.size > 1 && (
        <Alert severity="warning">Selecciona posiciones de un mismo centro receptor.</Alert>
      )}
      <Typography
        variant="body2"
        sx={{ mt: 2, p: 1.5, bgcolor: '#F0F5E5', borderRadius: 1, fontWeight: 700 }}
      >
        {new Set(lines.map((l) => l.orderId)).size} órdenes · {lines.length} posiciones
        seleccionadas
      </Typography>
    </Panel>
  );
}
