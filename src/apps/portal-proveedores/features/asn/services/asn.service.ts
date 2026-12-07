import type { Embarque } from '../tipos';

export const emptyFilters = {
  id: '',
  order: '',
  material: '',
  company: '',
  center: '',
  date: '',
  arrival: '',
  status: '',
};

export function filtrarEmbarques(shipments: Embarque[], filters: typeof emptyFilters) {
  return shipments.filter(
    (s) =>
      s.id.includes(filters.id) &&
      s.lines.some(
        (l) =>
          l.orderId.includes(filters.order) &&
          `${l.material} ${l.description}`.toLowerCase().includes(filters.material.toLowerCase()),
      ) &&
      (!filters.company || s.company === filters.company) &&
      (!filters.center || s.center === filters.center) &&
      (!filters.date || s.date === filters.date) &&
      (!filters.arrival || s.arrival === filters.arrival) &&
      (!filters.status || s.status === filters.status),
  );
}
