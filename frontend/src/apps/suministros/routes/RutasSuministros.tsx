import { Outlet } from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';

import { PATHS } from './rutas';

import ProveedorDemo from '../mocks/ProveedorDemo';

import Inicio from '../inicio/pages/Inicio';

import ConsultarRelease from '../release/pages/ConsultarRelease';

import CrearAsn from '../asn/pages/CrearAsn';
import ConsultarAsn from '../asn/pages/ConsultarAsn';
import DetalleAsn from '../asn/pages/DetalleAsn';

import Etiquetas from '../etiquetas/pages/Etiquetas';
import ListaEmpaque from '../packing_list/pages/ListaEmpaque';

export const rutasSuministros: RouteObject[] = [
  {
    element: (
      <ProveedorDemo>
        <Outlet />
      </ProveedorDemo>
    ),

    children: [
      {
        path: PATHS.DASHBOARD,
        element: <Inicio />,
      },
      {
        path: PATHS.PURCHASE_ORDERS,
        element: <ConsultarRelease />,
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
];
