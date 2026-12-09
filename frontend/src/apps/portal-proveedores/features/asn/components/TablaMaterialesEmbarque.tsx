import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import type { PosicionEmbarque } from '../tipos';

type Props = { lines: PosicionEmbarque[]; showOrder?: boolean };

export function TablaMaterialesEmbarque({ lines, showOrder = true }: Props) {
  const headers = ['Posición', 'Material', 'Descripción', 'Cantidad', 'UM', 'HU'];
  if (showOrder) headers.unshift('Orden');

  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            {headers.map((header) => (
              <TableCell key={header}>{header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {lines.map((line) => (
            <TableRow key={`${line.orderId}-${line.id}`}>
              {showOrder && <TableCell>{line.orderId}</TableCell>}
              <TableCell>{line.id}</TableCell>
              <TableCell>{line.material}</TableCell>
              <TableCell>{line.description}</TableCell>
              <TableCell>{line.quantity}</TableCell>
              <TableCell>{line.unit}</TableCell>
              <TableCell>{line.packageId}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
