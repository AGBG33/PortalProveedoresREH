import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
} from '@mui/material';
import { estadoOrden } from '../estadoOrden';
import { money } from '@/shared/utils/money';
import type { OrdenCompra } from '../tipos';
import { IndicadorEstatus } from '@/apps/portal-proveedores/components/IndicadorEstatus';
import { DatosDocumento } from '@/apps/portal-proveedores/components/DatosDocumento';

export default function DialogoDetalleOrden({
  detail,
  onClose,
}: {
  detail: OrdenCompra | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!detail} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        Detalle de orden de compra
        <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
          PO {detail?.id}
        </Typography>
      </DialogTitle>
      <DialogContent dividers>
        {detail && (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
            <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2 }}>
              <Typography variant="h4" sx={{ mb: 2 }}>
                Información general
              </Typography>
              <DatosDocumento
                datos={[
                  { etiqueta: 'Número de orden', valor: detail.id },
                  { etiqueta: 'Sociedad', valor: detail.company },
                  { etiqueta: 'Fecha del documento', valor: detail.date },
                  { etiqueta: 'Grupo de compras', valor: detail.group },
                  { etiqueta: 'Condiciones de pago', valor: detail.terms },
                  { etiqueta: 'Posiciones', valor: detail.positions.length },
                  { etiqueta: 'Importe total', valor: money(detail.total) },
                ]}
              />
            </Box>
            <Stack spacing={2}>
              <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2 }}>
                <Typography variant="h4" sx={{ mb: 2 }}>
                  Información de expedición
                </Typography>
                <DatosDocumento
                  datos={[
                    { etiqueta: 'Centro receptor', valor: detail.center },
                    {
                      etiqueta: 'Fechas de entrega',
                      valor: [...new Set(detail.positions.map((p) => p.delivery))].join(', '),
                    },
                  ]}
                />
              </Box>
              <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2 }}>
                <Typography variant="h4" sx={{ mb: 1.5 }}>
                  Estatus del documento
                </Typography>
                <IndicadorEstatus status={estadoOrden(detail)} />
              </Box>
            </Stack>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
