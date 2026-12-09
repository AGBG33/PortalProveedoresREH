import { Box, Typography, Stack } from '@mui/material';
import type { Embarque } from '@/apps/portal-proveedores/features/asn/tipos';
import { DatosDocumento } from '@/apps/portal-proveedores/components/DatosDocumento';

type Props = { shipment: Embarque; packageItem: Embarque['packages'][number] };

export function VistaPreviaEtiqueta({ shipment: s, packageItem: p }: Props) {
  return (
    <Box sx={{ border: '1.5px solid #353535', bgcolor: '#fff', color: '#222' }}>
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          borderBottom: '1px solid #444',
        }}
      >
        <Box>
          <Typography variant="caption">UNIDAD DE MANIPULACIÓN</Typography>
          <Typography variant="h2">{p.id}</Typography>
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 800 }}>
          REHAU
        </Typography>
      </Stack>
      <Box sx={{ p: 2, borderBottom: '1px solid #444' }}>
        <DatosDocumento
          datos={[
            { etiqueta: 'ASN', valor: s.id },
            { etiqueta: 'Tipo de embalaje', valor: p.type },
            { etiqueta: 'Centro receptor', valor: s.center },
            { etiqueta: 'Fecha de embarque', valor: s.date },
          ]}
        />
      </Box>
      {s.lines
        .filter((l) => l.packageId === p.id)
        .map((l) => (
          <Box key={`${l.orderId}-${l.id}`} sx={{ p: 2, borderBottom: '1px solid #444' }}>
            <Typography variant="caption">MATERIAL · {l.material}</Typography>
            <Typography sx={{ fontWeight: 700, my: 0.5 }}>{l.description}</Typography>
            <DatosDocumento
              datos={[
                { etiqueta: 'Cantidad', valor: `${l.quantity} ${l.unit}` },
                { etiqueta: 'Orden / posición', valor: `${l.orderId} / ${l.id}` },
              ]}
            />
          </Box>
        ))}
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Código de identificación no disponible
        </Typography>
      </Box>
    </Box>
  );
}
