import { Box, Button, Stack } from '@mui/material';
import type { ReactNode } from 'react';
import { Panel } from './PortalUI';
import { filterGrid } from './portalStyles';

type Props = {
  children: ReactNode;
  onSearch: () => void;
  onClear: () => void;
};

export function FilterPanel({ children, onSearch, onClear }: Props) {
  return (
    <Panel title="Filtros de búsqueda">
      <Box sx={filterGrid}>{children}</Box>
      <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end', mt: 2 }}>
        <Button onClick={onClear}>Limpiar</Button>
        <Button variant="contained" onClick={onSearch}>
          Buscar
        </Button>
      </Stack>
    </Panel>
  );
}
