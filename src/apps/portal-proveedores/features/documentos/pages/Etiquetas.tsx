import { VistaPreviaEtiqueta } from '../components/VistaPreviaEtiqueta';
import { useState } from 'react';
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { useEmbarques } from '@/apps/portal-proveedores/features/asn/hooks/useEmbarques';
import { PageHeader, Panel } from '@/shared/components/PortalUI';
export default function Etiquetas() {
  const { shipments } = useEmbarques();
  const [params] = useSearchParams();
  const [id, setId] = useState(params.get('asn') ?? shipments[0]?.id ?? '');
  const [hu, setHu] = useState('');
  const [mode, setMode] = useState('Impresión');
  const [copies, setCopies] = useState('1');
  const s = shipments.find((x) => x.id === id);
  const p = s?.packages.find((x) => x.id === hu) ?? s?.packages[0];
  return (
    <>
      <PageHeader title="Impresión / Reimpresión de etiquetas" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1.5fr' }, gap: 2 }}>
        <Panel title="Buscar registros">
          <Stack spacing={2}>
            <ToggleButtonGroup
              color="primary"
              size="small"
              exclusive
              value={mode}
              onChange={(_, value: string | null) => {
                if (value) setMode(value);
              }}
              fullWidth
              aria-label="Operación de etiquetas"
            >
              <ToggleButton value="Impresión">Impresión</ToggleButton>
              <ToggleButton value="Reimpresión">Reimpresión</ToggleButton>
            </ToggleButtonGroup>
            <TextField
              select
              label="ASN"
              value={id}
              onChange={(e) => {
                setId(e.target.value);
                setHu('');
              }}
            >
              {shipments.map((x) => (
                <MenuItem key={x.id} value={x.id}>
                  {x.id}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Embalaje"
              value={p?.id ?? ''}
              onChange={(e) => setHu(e.target.value)}
            >
              {s?.packages.map((x) => (
                <MenuItem key={x.id} value={x.id}>
                  {x.id} · {x.type}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </Panel>
        <Panel title="Vista previa de etiqueta">
          {s && p && <VistaPreviaEtiqueta shipment={s} packageItem={p} />}
          <Stack spacing={2} sx={{ mt: 2 }}>
            <Typography variant="h4">Configuración de impresión</Typography>
            <TextField
              label="Número de copias"
              type="number"
              value={copies}
              onChange={(e) => setCopies(e.target.value)}
            />
            <Button variant="contained" disabled>
              {mode === 'Reimpresión' ? 'Reimprimir etiqueta' : 'Imprimir etiqueta'}
            </Button>
            <Typography variant="caption" color="text.secondary">
              Impresión no disponible.
            </Typography>
          </Stack>
        </Panel>
      </Box>
    </>
  );
}
