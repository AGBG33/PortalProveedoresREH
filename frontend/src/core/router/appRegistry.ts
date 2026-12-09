import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined';

import type { Aplicacion } from './tipos';

import { rutasSuministros } from '@/apps/suministros/routes/RutasSuministros';

import { navigation as navegacionSuministros } from '@/apps/suministros/routes/navegacion';

export const applications: Aplicacion[] = [
  {
    id: 'SUMINISTROS',

    name: 'Suministros y ASN',

    description: 'Consulta de Release, avisos de embarque y documentos logísticos.',

    basePath: '/suppliers',

    icon: LocalShippingOutlined,

    requiredPermission: 'suministros.access',

    routes: rutasSuministros,

    navigation: navegacionSuministros,
  },
];
