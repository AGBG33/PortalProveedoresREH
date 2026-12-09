import { Box, Paper, Stack, Typography, TextField, MenuItem } from '@mui/material';
import type { ReactNode } from 'react';
export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 3 }}
    >
      <Box>
        <Typography variant="h2" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography color="text.secondary" variant="body2" sx={{ mt: 0.75 }}>
            {description}
          </Typography>
        )}
      </Box>
      {action}
    </Stack>
  );
}
export function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, md: 2.5 },
        mb: 2.5,
        minWidth: 0,
        boxShadow: '0 2px 5px rgba(33,43,54,0.025)',
      }}
    >
      {title && (
        <Typography variant="h4" sx={{ mb: 3 }}>
          {title}
        </Typography>
      )}
      {children}
    </Paper>
  );
}
export function Field({
  label,
  value,
  onChange,
  options,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options?: string[];
  type?: string;
}) {
  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      type={type}
      select={!!options}
      fullWidth
      slotProps={type === 'date' ? { inputLabel: { shrink: true } } : undefined}
    >
      {options && [
        <MenuItem key="all" value="">
          Todos
        </MenuItem>,
        ...options.map((o) => (
          <MenuItem key={o} value={o}>
            {o}
          </MenuItem>
        )),
      ]}
    </TextField>
  );
}
