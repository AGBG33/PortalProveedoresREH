import { PATHS } from './rutas';
export const navigation = [
  { label: 'Inicio', path: PATHS.DASHBOARD },
  { label: 'Consultar órdenes de compra', path: PATHS.PURCHASE_ORDERS },
  { label: 'Creación de ASN', path: PATHS.ASN.CREATE },
  { label: 'Consulta de ASN', path: PATHS.ASN.LIST },
  { label: 'Impresión / reimpresión de etiquetas', path: PATHS.DOCUMENTS.LABELS },
  { label: 'Packing List', path: PATHS.DOCUMENTS.PACKING_LIST },
];
