import { createContext } from 'react';
import type { Embarque } from '../asn/tipos';
export const ContextoDemo = createContext<{
  shipments: Embarque[];
  save: (shipment: Embarque) => void;
} | null>(null);
