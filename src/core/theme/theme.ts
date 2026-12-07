import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#B52272', light: '#DE75AE', dark: '#85164F', contrastText: '#FFFFFF' },
    secondary: { main: '#44484B' },
    background: { default: '#F3F4F6', paper: '#FFFFFF' },
    text: { primary: '#252B30', secondary: '#606870' },
    divider: '#E3E6E9',
    success: { main: '#52752B' },
    warning: { main: '#95600B' },
    error: { main: '#B42318' },
    info: { main: '#28658B' },
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    h1: { fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.04em' },
    h2: { fontSize: '1.65rem', fontWeight: 700, letterSpacing: '-0.025em' },
    h3: { fontSize: '1.4rem', fontWeight: 700 },
    h4: { fontSize: '1rem', fontWeight: 700 },
    subtitle2: { fontSize: '0.82rem', fontWeight: 700 },
    body1: { fontSize: '0.9rem' },
    body2: { fontSize: '0.8125rem' },
    caption: { fontSize: '0.75rem' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { padding: '8px 16px', borderRadius: 7 },
        sizeSmall: { padding: '5px 10px' },
      },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', size: 'small' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: '#FFFFFF', borderRadius: 7 },
        notchedOutline: { borderColor: '#DCE0E4' },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: '#E8EBED', fontSize: '0.8125rem' },
        head: {
          fontWeight: 700,
          backgroundColor: '#F4F5F6',
          color: '#525B63',
          fontSize: '0.72rem',
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
          letterSpacing: '0.025em',
        },
        sizeSmall: { padding: '11px 12px' },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.Mui-selected': { backgroundColor: '#F1F6E5' },
          '&.MuiTableRow-hover:hover': { backgroundColor: '#F6F8F1' },
        },
      },
    },
    MuiDialogTitle: { styleOverrides: { root: { fontSize: '1.1rem', fontWeight: 700 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600, borderRadius: 6 } } },
  },
});
