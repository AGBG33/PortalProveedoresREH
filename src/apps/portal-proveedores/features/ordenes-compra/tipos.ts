export type PosicionOrden = {
  id: string;
  material: string;
  description: string;
  requested: number;
  supplied: number;
  unit: string;
  delivery: string;
};
export type OrdenCompra = {
  id: string;
  date: string;
  center: string;
  company: string;
  group: string;
  terms: string;
  total: number;
  positions: PosicionOrden[];
};
