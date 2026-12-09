import { Outlet } from 'react-router-dom';

import type { RouteObject } from 'react-router-dom';

import RequirePermission from '@/core/permissions/RequirePermission';

import { PATHS } from './rutas';

import ProveedorDemo from '../mocks/ProveedorDemo';

import Inicio from '../inicio/pages/Inicio';

import ConsultarRelease from '../release/pages/ConsultarRelease';

import CrearAsn from '../asn/pages/CrearAsn';

import ConsultarAsn from '../asn/pages/ConsultarAsn';

import DetalleAsn from '../asn/pages/DetalleAsn';

import Etiquetas from '../etiquetas/pages/Etiquetas';

import ListaEmpaque from '../packing_list/pages/ListaEmpaque';

// ==========================================
// RUTAS DEL MÓDULO SUMINISTROS
// ==========================================

export const rutasSuministros: RouteObject[] = [
  {
    element: (
      <ProveedorDemo>
        <Outlet />
      </ProveedorDemo>
    ),

    children: [
      // ======================================
      // INICIO
      // ======================================

      {
        path: PATHS.DASHBOARD,

        element: (
          <RequirePermission permisos="suministros.access">
            <Inicio />
          </RequirePermission>
        ),
      },

      // ======================================
      // CONSULTA DE RELEASE
      // ======================================

      {
        path: PATHS.PURCHASE_ORDERS,

        element: (
          <RequirePermission permisos="suministros.release.view">
            <ConsultarRelease />
          </RequirePermission>
        ),
      },

      // ======================================
      // CREACIÓN DE ASN
      // ======================================

      {
        path: PATHS.ASN.CREATE,

        element: (
          <RequirePermission permisos="suministros.asn.create">
            <CrearAsn key="create" />
          </RequirePermission>
        ),
      },

      // ======================================
      // EDICIÓN DE ASN
      // ======================================

      {
        path: PATHS.ASN.EDIT,

        element: (
          <RequirePermission permisos={['suministros.asn.view', 'suministros.asn.edit']}>
            <CrearAsn key="edit" />
          </RequirePermission>
        ),
      },

      // ======================================
      // CONSULTA DE ASN
      // ======================================

      {
        path: PATHS.ASN.LIST,

        element: (
          <RequirePermission permisos="suministros.asn.view">
            <ConsultarAsn />
          </RequirePermission>
        ),
      },

      // ======================================
      // DETALLE DE ASN
      // ======================================

      {
        path: PATHS.ASN.DETAIL,

        element: (
          <RequirePermission permisos="suministros.asn.view">
            <DetalleAsn />
          </RequirePermission>
        ),
      },

      // ======================================
      // ETIQUETAS
      // ======================================

      {
        path: PATHS.DOCUMENTS.LABELS,

        element: (
          <RequirePermission permisos="suministros.etiquetas.view">
            <Etiquetas />
          </RequirePermission>
        ),
      },

      // ======================================
      // PACKING LIST
      // ======================================

      {
        path: PATHS.DOCUMENTS.PACKING_LIST,

        element: (
          <RequirePermission permisos="suministros.packing_list.view">
            <ListaEmpaque />
          </RequirePermission>
        ),
      },
    ],
  },
];
