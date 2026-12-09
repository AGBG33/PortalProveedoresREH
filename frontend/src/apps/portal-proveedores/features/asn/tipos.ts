import type { PosicionOrden } from '../ordenes-compra/tipos';
export type PosicionEmbarque = PosicionOrden & {
  orderId: string;
  quantity: number;
  packageId: string;
};
export type Embarque = {
  id: string;
  date: string;
  arrival: string;
  center: string;
  company: string;
  status: 'Pendiente de confirmación' | 'Contabilizado';
  lines: PosicionEmbarque[];
  packages: { id: string; type: string }[];
};
