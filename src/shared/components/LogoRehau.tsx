import { Box } from '@mui/material';
import logoRehau from '@/assets/logos/REHAU.png';

interface LogoRehauProps {
  width?: number | string;
}

export default function LogoRehau({ width = 140 }: LogoRehauProps) {
  return (
    <Box
      component="img"
      src={logoRehau}
      alt="REHAU"
      sx={{
        width,
        height: 'auto',
        maxWidth: '100%',
        objectFit: 'contain',
        display: 'block',
      }}
    />
  );
}
