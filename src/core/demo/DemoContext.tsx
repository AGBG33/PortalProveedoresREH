import { createContext } from 'react';
import type { Shipment } from './data';
export const DemoContext = createContext<{shipments:Shipment[]; save:(shipment:Shipment)=>void}|null>(null);
