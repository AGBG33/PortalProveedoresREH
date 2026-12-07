import { createContext } from 'react';
import type { Embarque } from '../features/asn/tipos';
export const ContextoDemo = createContext<{
  shipments: Embarque[];
  save: (shipment: Embarque) => void;
} | null>(null);
