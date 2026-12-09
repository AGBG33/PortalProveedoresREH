import { TablaEmbalajes } from '@/apps/portal-proveedores/features/asn/components/TablaEmbalajes';
import { DatosDocumento } from '@/apps/portal-proveedores/components/DatosDocumento';
import { IndicadorEstatus } from '@/apps/portal-proveedores/components/IndicadorEstatus';
import { TablaMaterialesEmbarque } from '@/apps/portal-proveedores/features/asn/components/TablaMaterialesEmbarque';
import { useState } from 'react';
import { Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { useEmbarques } from '@/apps/portal-proveedores/features/asn/hooks/useEmbarques';
import { PageHeader, Panel } from '@/shared/components/PortalUI';
export default function ListaEmpaque() {
  const { shipments } = useEmbarques();
  const [params] = useSearchParams();
  const [id, setId] = useState(params.get('asn') ?? shipments[0]?.id ?? '');
  const s = shipments.find((x) => x.id === id);
  return (
    <>
      <PageHeader title="Packing List" description="Lista de empaque del aviso de embarque." />
      <Panel>
        <TextField
          select
          label="Seleccionar ASN"
          value={id}
          onChange={(e) => setId(e.target.value)}
          fullWidth
        >
          {shipments.map((x) => (
            <MenuItem key={x.id} value={x.id}>
              {x.id}
            </MenuItem>
          ))}
        </TextField>
      </Panel>
      {s && (
        <Panel title="REHAU · PACKING LIST">
          <DatosDocumento
            datos={[
              { etiqueta: 'Número ASN', valor: s.id },
              { etiqueta: 'Estatus', valor: <IndicadorEstatus status={s.status} /> },
              { etiqueta: 'Centro receptor', valor: s.center },
              { etiqueta: 'Sociedad', valor: s.company },
              { etiqueta: 'Fecha de embarque', valor: s.date },
              { etiqueta: 'Llegada estimada', valor: s.arrival },
            ]}
          />
          <Typography variant="h4" sx={{ mt: 3, mb: 1 }}>
            Materiales
          </Typography>
          <TablaMaterialesEmbarque lines={s.lines} showOrder={false} />
          <Typography variant="h4" sx={{ mt: 3 }}>
            Materiales de embalaje
          </Typography>
          <TablaEmbalajes embarque={s} />
          <Box sx={{ p: 2, bgcolor: '#F0F5E5', borderRadius: 1.5, my: 2 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Posiciones: {s.lines.length}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Embalajes: {s.packages.length}
              </Typography>
            </Stack>
          </Box>
          <Button disabled variant="contained">
            Descargar PDF
          </Button>
        </Panel>
      )}
    </>
  );
}
