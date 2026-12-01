import { useState } from 'react';
import type { ReactNode } from 'react';
import { DemoContext } from './DemoContext';
import { initialShipments } from './data';
import type { Shipment } from './data';
export default function DemoProvider({children}:{children:ReactNode}) {
 const [shipments,setShipments]=useState(initialShipments);
 function save(shipment:Shipment){setShipments(old=>old.some(s=>s.id===shipment.id)?old.map(s=>s.id===shipment.id?shipment:s):[shipment,...old]);}
 return <DemoContext.Provider value={{shipments,save}}>{children}</DemoContext.Provider>;
}
