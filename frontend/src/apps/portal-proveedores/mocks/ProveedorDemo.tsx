import { useState } from 'react';
import type { ReactNode } from 'react';
import { ContextoDemo } from './ContextoDemo';
import { embarquesIniciales } from './embarques.mock';
import type { Embarque } from '../features/asn/tipos';
export default function ProveedorDemo({ children }: { children: ReactNode }) {
  const [shipments, setShipments] = useState(embarquesIniciales);
  function save(shipment: Embarque) {
    setShipments((old) =>
      old.some((s) => s.id === shipment.id)
        ? old.map((s) => (s.id === shipment.id ? shipment : s))
        : [shipment, ...old],
    );
  }
  return <ContextoDemo.Provider value={{ shipments, save }}>{children}</ContextoDemo.Provider>;
}
