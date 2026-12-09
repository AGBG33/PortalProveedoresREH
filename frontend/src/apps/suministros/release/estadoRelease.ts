import type { OrdenCompra } from './tipos';
export const estadoRelease = (o: OrdenCompra) =>
  o.positions.every((p) => p.supplied >= p.requested)
    ? 'Completada'
    : o.positions.some((p) => p.supplied > 0)
      ? 'Parcial'
      : 'Abierta';
