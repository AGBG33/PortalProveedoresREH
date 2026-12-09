import { Outlet } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';

import { PATHS } from './rutas';

import ProveedorDemo from '../mocks/ProveedorDemo';
import LayoutPortalProveedores from '../layouts/LayoutPortalProveedores';

import Inicio from '../features/inicio/pages/Inicio';

import ConsultarOrdenesCompra from '../features/ordenes-compra/pages/ConsultarOrdenesCompra';

import CrearAsn from '../features/asn/pages/CrearAsn';
import ConsultarAsn from '../features/asn/pages/ConsultarAsn';
import DetalleAsn from '../features/asn/pages/DetalleAsn';

import Etiquetas from '../features/documentos/pages/Etiquetas';
import ListaEmpaque from '../features/documentos/pages/ListaEmpaque';

export const rutasPortalProveedores: RouteObject[] = [
  {
    element: (
      <ProveedorDemo>
        <Outlet />
      </ProveedorDemo>
    ),

    children: [
      {
        element: <LayoutPortalProveedores />,

        children: [
          {
            path: PATHS.DASHBOARD,
            element: <Inicio />,
          },
          {
            path: PATHS.PURCHASE_ORDERS,
            element: <ConsultarOrdenesCompra />,
          },
          {
            path: PATHS.ASN.CREATE,
            element: <CrearAsn key="create" />,
          },
          {
            path: PATHS.ASN.EDIT,
            element: <CrearAsn key="edit" />,
          },
          {
            path: PATHS.ASN.LIST,
            element: <ConsultarAsn />,
          },
          {
            path: PATHS.ASN.DETAIL,
            element: <DetalleAsn />,
          },
          {
            path: PATHS.DOCUMENTS.LABELS,
            element: <Etiquetas />,
          },
          {
            path: PATHS.DOCUMENTS.PACKING_LIST,
            element: <ListaEmpaque />,
          },
        ],
      },
    ],
  },
];
