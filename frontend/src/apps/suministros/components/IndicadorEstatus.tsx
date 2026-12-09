import { Chip } from '@mui/material';

export function IndicadorEstatus({ status }: { status: string }) {
  const completo = ['Contabilizado', 'Completada', 'Abierta'].includes(status);
  const colores = completo
    ? { bgcolor: '#E8F2D9', color: '#405D23' }
    : { bgcolor: '#F9E5F0', color: '#92205D' };
  return (
    <Chip
      size="small"
      label={status}
      sx={{ ...colores, maxWidth: '100%', height: 25, '& .MuiChip-label': { px: 1.2 } }}
    />
  );
}
