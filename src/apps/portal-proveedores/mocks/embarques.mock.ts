import type { Embarque } from '../features/asn/tipos';
import { orders } from './ordenesCompra.mock';
export const embarquesIniciales: Embarque[] = [
  {
    id: '1800000125',
    date: '2026-11-30',
    arrival: '2026-12-04',
    center: orders[0].center,
    company: '1000',
    status: 'Pendiente de confirmación',
    lines: [
      { ...orders[0].positions[0], orderId: orders[0].id, quantity: 200, packageId: 'HU-001' },
    ],
    packages: [{ id: 'HU-001', type: 'Pallet' }],
  },
];
