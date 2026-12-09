import { useState } from 'react';
import { Box, Button, Drawer, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';

import MenuPrincipal from '@/core/navigation/MenuPrincipal';

export default function LayoutPrincipal() {
  const [open, setOpen] = useState(false);

  const menu = <MenuPrincipal onNavigate={() => setOpen(false)} />;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box
        component="aside"
        sx={{
          display: { xs: 'none', md: 'block' },
          bgcolor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
          width: 250,
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
        }}
      >
        {menu}
      </Box>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: { width: 250 },
          },
        }}
      >
        {menu}
      </Drawer>

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          p: { xs: 2, md: 3.5 },
          maxWidth: 1800,
          mx: 'auto',
        }}
      >
        <Button
          onClick={() => setOpen(true)}
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
            mb: 2,
          }}
        >
          Menú
        </Button>

        <Box sx={{ maxWidth: 1440, mx: 'auto' }}>
          <Typography
            variant="caption"
            color="primary.main"
            sx={{
              display: 'block',
              mb: 1,
              fontWeight: 600,
            }}
          >
            Portal de proveedores
          </Typography>

          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
