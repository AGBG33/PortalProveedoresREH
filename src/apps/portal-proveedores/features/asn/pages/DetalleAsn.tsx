import { TablaEmbalajes } from '@/apps/portal-proveedores/features/asn/components/TablaEmbalajes';
import { DatosDocumento } from '@/apps/portal-proveedores/components/DatosDocumento';
import { TablaMaterialesEmbarque } from '@/apps/portal-proveedores/features/asn/components/TablaMaterialesEmbarque';
import { asnEditPath } from '@/apps/portal-proveedores/routes/rutas';
import { useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { useEmbarques } from '@/apps/portal-proveedores/features/asn/hooks/useEmbarques';
import { PageHeader, Panel } from '@/shared/components/PortalUI';
import { IndicadorEstatus } from '@/apps/portal-proveedores/components/IndicadorEstatus';
import { PATHS } from '@/apps/portal-proveedores/routes/rutas';
export default function DetalleAsn() {
  const { id } = useParams();
  const { shipments, save } = useEmbarques();
  const [confirm, setConfirm] = useState(false);
  const s = shipments.find((x) => x.id === id);
  if (!s) return <Alert severity="warning">ASN no encontrado.</Alert>;
  return (
    <>
      <PageHeader
        title="Detalle de ASN"
        action={
          <Button component={Link} to={PATHS.ASN.LIST}>
            Volver a consulta
          </Button>
        }
      />
      <Panel title={`ASN ${s.id}`}>
        <DatosDocumento
          datos={[
            { etiqueta: 'Estatus', valor: <IndicadorEstatus status={s.status} /> },
            { etiqueta: 'Centro receptor', valor: s.center },
            { etiqueta: 'Fecha de embarque', valor: s.date },
            { etiqueta: 'Llegada estimada', valor: s.arrival },
            { etiqueta: 'Sociedad', valor: s.company },
            { etiqueta: 'Posiciones', valor: s.lines.length },
          ]}
        />
      </Panel>
      <Panel title="Detalle de materiales">
        <TablaMaterialesEmbarque lines={s.lines} />
      </Panel>
      <Panel title="Embalajes">
        <TablaEmbalajes embarque={s} />
      </Panel>
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
        {s.status !== 'Contabilizado' && (
          <>
            <Button component={Link} to={asnEditPath(s.id)}>
              Modificar
            </Button>
            <Button variant="contained" onClick={() => setConfirm(true)}>
              Confirmar y contabilizar
            </Button>
          </>
        )}
        <Button component={Link} to={`${PATHS.DOCUMENTS.PACKING_LIST}?asn=${s.id}`}>
          Packing List
        </Button>
        <Button component={Link} to={`${PATHS.DOCUMENTS.LABELS}?asn=${s.id}`}>
          Etiquetas
        </Button>
      </Stack>
      <Dialog open={confirm} onClose={() => setConfirm(false)}>
        <DialogTitle>Confirmar ASN</DialogTitle>
        <DialogContent>
          La confirmación actualiza el estado en esta sesión. No se enviará una solicitud a SAP.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirm(false)}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={() => {
              save({ ...s, status: 'Contabilizado' });
              setConfirm(false);
            }}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
