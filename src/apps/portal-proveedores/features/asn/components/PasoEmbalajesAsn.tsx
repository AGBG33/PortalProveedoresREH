import { Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { Panel, Field } from '@/shared/components/PortalUI';
import { filterGrid } from '@/shared/components/portalStyles';
import type { useFormularioAsn } from '../hooks/useFormularioAsn';
import { key } from '../hooks/useFormularioAsn';
type Wizard = ReturnType<typeof useFormularioAsn>;
export default function PasoEmbalajesAsn({ wizard }: { wizard: Wizard }) {
  const { date, setDate, arrival, setArrival, packages, setPackages, lines, update } = wizard;
  return (
    <Panel title="Estructura de embalajes">
      <Typography variant="h4" sx={{ mb: 2 }}>
        Fechas del embarque
      </Typography>
      <Box sx={filterGrid}>
        <Field label="Fecha de embarque" type="date" value={date} onChange={setDate} />
        <Field label="Llegada estimada" type="date" value={arrival} onChange={setArrival} />
      </Box>
      <Stack spacing={2} sx={{ mt: 3 }}>
        <Typography variant="h4">Unidades de manipulación (HU)</Typography>
        {packages.map((p) => (
          <Stack
            key={p.id}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ p: 1.5, bgcolor: '#F6F8F2', borderRadius: 1.5, alignItems: { sm: 'center' } }}
          >
            <Typography sx={{ minWidth: 100, alignSelf: 'center' }}>{p.id}</Typography>
            <TextField
              select
              label="Tipo de embalaje"
              value={p.type}
              onChange={(e) =>
                setPackages((old) =>
                  old.map((x) => (x.id === p.id ? { ...x, type: e.target.value } : x)),
                )
              }
            >
              <MenuItem value="Pallet">Pallet</MenuItem>
              <MenuItem value="Caja">Caja</MenuItem>
            </TextField>
          </Stack>
        ))}
        <Button
          variant="outlined"
          sx={{ alignSelf: 'flex-start' }}
          onClick={() =>
            setPackages((old) => [
              ...old,
              { id: `HU-${String(old.length + 1).padStart(3, '0')}`, type: 'Caja' },
            ])
          }
        >
          Agregar embalaje
        </Button>
        <Typography variant="h4" sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          Asignación de materiales
        </Typography>
        {lines.map((l) => (
          <Stack
            key={key(l)}
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              p: 1.5,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1.5,
              alignItems: { sm: 'center' },
            }}
          >
            <Typography sx={{ flex: 1 }}>
              {l.material} · {l.quantity} {l.unit} · PO {l.orderId}/{l.id}
            </Typography>
            <TextField
              select
              label="Embalaje asignado"
              value={l.packageId}
              onChange={(e) => update(key(l), { packageId: e.target.value })}
              sx={{ minWidth: 180 }}
            >
              {packages.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.id} · {p.type}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        ))}
      </Stack>
    </Panel>
  );
}
