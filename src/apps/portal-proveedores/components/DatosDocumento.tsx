import { Box, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type Props = { datos: { etiqueta: string; valor: ReactNode }[] };

export function DatosDocumento({ datos }: Props) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
        gap: 2,
      }}
    >
      {datos.map(({ etiqueta, valor }) => (
        <Stack key={etiqueta} spacing={0.5}>
          <Typography variant="caption" color="text.secondary">
            {etiqueta}
          </Typography>
          <Typography
            component="div"
            variant="body2"
            sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}
          >
            {valor}
          </Typography>
        </Stack>
      ))}
    </Box>
  );
}
