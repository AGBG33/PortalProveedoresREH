import { Box, Typography } from '@mui/material';
import { Panel } from '@/shared/components/PortalUI';
import { DatosDocumento } from '@/apps/portal-proveedores/components/DatosDocumento';
import { TablaMaterialesEmbarque } from './TablaMaterialesEmbarque';
import type { useFormularioAsn } from '../hooks/useFormularioAsn';

type Wizard = ReturnType<typeof useFormularioAsn>;
export default function PasoRevisionAsn({ wizard }: { wizard: Wizard }) {
  const { date, arrival, lines, packages } = wizard;
  return (
    <Panel title="Revisión del aviso de embarque">
      <DatosDocumento
        datos={[
          { etiqueta: 'Fecha de embarque', valor: date },
          { etiqueta: 'Llegada estimada', valor: arrival },
          { etiqueta: 'Posiciones', valor: lines.length },
          {
            etiqueta: 'Embalajes asignados',
            valor: packages.filter((p) => lines.some((l) => l.packageId === p.id)).length,
          },
        ]}
      />
      <Box sx={{ mt: 3 }}>
        <Typography variant="h4" sx={{ mb: 1.5 }}>
          Materiales del embarque
        </Typography>
        <TablaMaterialesEmbarque lines={lines} />
      </Box>
      <Typography color="text.secondary" variant="body2" sx={{ mt: 2 }}>
        Verifica las cantidades, fechas y embalajes antes de guardar.
      </Typography>
    </Panel>
  );
}
