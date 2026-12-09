import type { SvgIconComponent } from '@mui/icons-material';

export interface OpcionNavegacion {
  id: string;
  label: string;
  path: string;
  icon: SvgIconComponent;

  exact?: boolean;
  excludePaths?: string[];

  requiredPermission?: string;
}

export interface SeccionNavegacion {
  id: string;
  title: string;
  items: OpcionNavegacion[];
}
