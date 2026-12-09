import { Box, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { PageHeader, Panel } from '@/shared/components/PortalUI';
import { PATHS } from '@/apps/suministros/routes/rutas';
import { obtenerRelease } from '@/apps/suministros/release/services/release.service';
import { estadoRelease } from '@/apps/suministros/release/estadoRelease';
import { useEmbarques } from '@/apps/suministros/asn/hooks/useEmbarques';
export default function Inicio() {
  const orders = obtenerRelease();
  const { shipments } = useEmbarques();
  return (
    <>
      <PageHeader
        title="Inicio"
        description="Consulta el estado de tus órdenes y avisos de embarque."
      />
      <Box
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' }, gap: 2 }}
      >
        {[
          {
            title: 'Órdenes pendientes',
            count: orders.filter((o) => estadoRelease(o) !== 'Completada').length,
            path: PATHS.PURCHASE_ORDERS,
          },
          {
            title: 'ASN pendientes',
            count: shipments.filter((s) => s.status !== 'Contabilizado').length,
            path: PATHS.ASN.LIST,
          },
          {
            title: 'ASN contabilizados',
            count: shipments.filter((s) => s.status === 'Contabilizado').length,
            path: PATHS.ASN.LIST,
          },
        ].map((c) => (
          <Panel key={c.title} title={c.title}>
            <Typography variant="h1" color="primary" sx={{ my: 1, fontSize: '2.4rem' }}>
              {c.count}
            </Typography>
            <Button size="small" component={Link} to={c.path} sx={{ px: 0, mt: 1 }}>
              Consultar
            </Button>
          </Panel>
        ))}
      </Box>
      <Panel title="Accesos rápidos">
        <Button variant="contained" component={Link} to={PATHS.ASN.CREATE}>
          Crear ASN
        </Button>{' '}
        <Button component={Link} to={PATHS.DOCUMENTS.LABELS}>
          Imprimir etiquetas
        </Button>
      </Panel>
    </>
  );
}
