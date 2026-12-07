export const PATHS = {
  DASHBOARD: '/suppliers',
  PURCHASE_ORDERS: '/suppliers/purchase-orders',
  ASN: {
    LIST: '/suppliers/asn',
    CREATE: '/suppliers/asn/create',
    DETAIL: '/suppliers/asn/:id',
    EDIT: '/suppliers/asn/:id/edit',
  },
  DOCUMENTS: {
    LABELS: '/suppliers/documents/labels',
    PACKING_LIST: '/suppliers/documents/packing-list',
  },
} as const;
export const asnDetailPath = (id: string) =>
  PATHS.ASN.DETAIL.replace(':id', encodeURIComponent(id));
export const asnEditPath = (id: string) => PATHS.ASN.EDIT.replace(':id', encodeURIComponent(id));
