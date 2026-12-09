import { estadoRelease } from '../estadoRelease';
import { orders } from '@/apps/suministros/mocks/release.mock';
import type { OrdenCompra } from '../tipos';

// Adaptador temporal de lectura. Django sustituirá esta fuente.
export function obtenerRelease(): OrdenCompra[] {
  return orders;
}

export const emptyFilters = {
  id: '',
  material: '',
  date: '',
  company: '',
  center: '',
  group: '',
  terms: '',
  status: '',
};

export function filtrarRelease(orders: OrdenCompra[], filters: typeof emptyFilters) {
  return orders.filter(
    (o) =>
      o.id.includes(filters.id) &&
      o.positions.some((p) =>
        `${p.material} ${p.description}`.toLowerCase().includes(filters.material.toLowerCase()),
      ) &&
      (!filters.date || o.date === filters.date) &&
      (!filters.company || o.company === filters.company) &&
      (!filters.center || o.center === filters.center) &&
      (!filters.group || o.group === filters.group) &&
      (!filters.terms || o.terms === filters.terms) &&
      (!filters.status || estadoRelease(o) === filters.status),
  );
}
