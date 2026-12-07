import type { ReactNode } from 'react';
import { Box, Typography, Paper, Stack } from '@mui/material';
import LogoRehau from '@/shared/components/LogoRehau';
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          width: { xs: '100%', md: '35%' },
          bgcolor: '#E8E9E9',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { xs: 4, md: 7 },
          minHeight: { xs: 260, md: '100vh' },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
          }}
        >
          <LogoRehau width={180} />
        </Box>
        <Stack spacing={3} sx={{ position: 'relative', zIndex: 1, maxWidth: 450, py: 4 }}>
          <Box sx={{ width: 40, height: 4, bgcolor: 'primary.main' }} />
          <Typography variant="h1">Portal de proveedores</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
            Administra servicios, productos y la operación de tu negocio desde un solo lugar.
          </Typography>
        </Stack>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ position: 'relative', zIndex: 1 }}
        >
          REHAU
        </Typography>
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            width: 240,
            height: 240,
            borderRadius: '50%',
            bgcolor: '#999999',
            top: -120,
            right: -100,
            opacity: 0.65,
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            width: 200,
            height: 200,
            borderRadius: '50%',
            bgcolor: '#B1D34B',
            bottom: -130,
            left: -75,
            opacity: 0.8,
          }}
        />
      </Box>
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 5 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: 420,
            p: { xs: 3, sm: 5 },
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}
        >
          {children}
        </Paper>
      </Box>
    </Box>
  );
}
