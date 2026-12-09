import HomeOutlined from '@mui/icons-material/HomeOutlined';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import AddBoxOutlined from '@mui/icons-material/AddBoxOutlined';
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';
import PrintOutlined from '@mui/icons-material/PrintOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';

import type { SeccionNavegacion } from '@/core/navigation/tipos';

import { PATHS } from './rutas';

export const navigation: SeccionNavegacion[] = [
  {
    id: 'general',
    title: 'GENERAL',

    items: [
      {
        id: 'suministros.inicio',
        label: 'Inicio',
        path: PATHS.DASHBOARD,
        icon: HomeOutlined,
        exact: true,
        requiredPermission: 'suministros.access',
      },
      {
        id: 'suministros.release',
        label: 'Consulta de Release',
        path: PATHS.PURCHASE_ORDERS,
        icon: ShoppingCartOutlined,
        exact: true,
        requiredPermission: 'suministros.release.view',
      },
    ],
  },

  {
    id: 'asn',
    title: 'ASN',

    items: [
      {
        id: 'suministros.asn.crear',
        label: 'Creación de ASN',
        path: PATHS.ASN.CREATE,
        icon: AddBoxOutlined,
        exact: true,
        requiredPermission: 'suministros.asn.create',
      },
      {
        id: 'suministros.asn.consultar',
        label: 'Consulta de ASN',
        path: PATHS.ASN.LIST,
        icon: LocalShippingOutlined,
        exact: false,
        excludePaths: [PATHS.ASN.CREATE],
        requiredPermission: 'suministros.asn.view',
      },
    ],
  },

  {
    id: 'documentos',
    title: 'DOCUMENTOS',

    items: [
      {
        id: 'suministros.etiquetas',
        label: 'Impresión / reimpresión de etiquetas',
        path: PATHS.DOCUMENTS.LABELS,
        icon: PrintOutlined,
        exact: true,
        requiredPermission: 'suministros.etiquetas.view',
      },
      {
        id: 'suministros.packing_list',
        label: 'Packing List',
        path: PATHS.DOCUMENTS.PACKING_LIST,
        icon: DescriptionOutlined,
        exact: true,
        requiredPermission: 'suministros.packing_list.view',
      },
    ],
  },
];
