export type Position = { id: string; material: string; description: string; requested: number; supplied: number; unit: string; delivery: string };
export type Order = { id: string; date: string; center: string; company: string; group: string; terms: string; total: number; positions: Position[] };
export const orders: Order[] = [
 {id:'4500010245', date:'2026-11-24', center:'1000 - Celaya', company:'1000', group:'001', terms:'30 días', total:45000, positions:[{id:'10',material:'MAT-1001',description:'Perfil PVC blanco',requested:1000,supplied:400,unit:'KG',delivery:'2026-12-04'},{id:'20',material:'MAT-1002',description:'Perfil PVC negro',requested:500,supplied:200,unit:'KG',delivery:'2026-12-04'}]},
 {id:'4500010246', date:'2026-11-25', center:'1000 - Celaya', company:'1000', group:'002', terms:'60 días', total:28000, positions:[{id:'10',material:'MAT-1003',description:'Accesorio de montaje',requested:300,supplied:0,unit:'PZA',delivery:'2026-12-07'}]},
 {id:'4500010247', date:'2026-11-26', center:'2000 - Monterrey', company:'1000', group:'001', terms:'30 días', total:19000, positions:[{id:'10',material:'MAT-1004',description:'Tubo industrial',requested:100,supplied:100,unit:'PZA',delivery:'2026-12-08'}]}
];
export const orderStatus = (o: Order) => o.positions.every(p=>p.supplied>=p.requested)?'Completada':o.positions.some(p=>p.supplied>0)?'Parcial':'Abierta';
export type ShipmentLine = Position & {orderId:string; quantity:number; packageId:string};
export type Shipment = {id:string; date:string; arrival:string; center:string; company:string; status:'Pendiente de confirmación'|'Contabilizado'; lines:ShipmentLine[]; packages:{id:string; type:string}[]};
export const initialShipments: Shipment[] = [{id:'1800000125',date:'2026-11-30',arrival:'2026-12-04',center:orders[0].center,company:'1000',status:'Pendiente de confirmación',lines:[{...orders[0].positions[0],orderId:orders[0].id,quantity:200,packageId:'HU-001'}],packages:[{id:'HU-001',type:'Pallet'}]}];
export const money=(n:number)=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
