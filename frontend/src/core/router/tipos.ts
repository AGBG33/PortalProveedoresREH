import type { RouteObject } from 'react-router-dom';
import type { SvgIconComponent } from '@mui/icons-material';

import type { SeccionNavegacion } from '@/core/navigation/tipos';

export interface Aplicacion {
  id: string;
  name: string;
  description: string;

  basePath: string;
  icon: SvgIconComponent;

  requiredPermission: string;

  routes: RouteObject[];
  navigation: SeccionNavegacion[];
}
