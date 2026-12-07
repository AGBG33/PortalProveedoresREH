import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import type { Embarque } from '../tipos';

export function TablaEmbalajes({ embarque }: { embarque: Embarque }) {
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Unidad HU</TableCell>
            <TableCell>Tipo de embalaje</TableCell>
            <TableCell align="right">Posiciones asignadas</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {embarque.packages.map((p) => (
            <TableRow key={p.id} hover>
              <TableCell>{p.id}</TableCell>
              <TableCell>{p.type}</TableCell>
              <TableCell align="right">
                {embarque.lines.filter((l) => l.packageId === p.id).length}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
