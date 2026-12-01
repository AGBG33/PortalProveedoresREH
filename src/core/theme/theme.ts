import { createTheme } from '@mui/material/styles';
export const theme = createTheme({
  palette: {
    mode: 'light', primary: { main: '#B52272', light: '#D65A9B', dark: '#85164F', contrastText: '#FFFFFF' }, secondary: { main: '#444444' },
    background: { default: '#F5F6F8', paper: '#FFFFFF' }, text: { primary: '#252525', secondary: '#666666' },
    success: {main:'#2E7D32'}, warning: {main:'#ED6C02'}, error: {main:'#D32F2F'}, info: {main:'#0288D1'},
  },
  typography: {fontFamily:'Arial, Helvetica, sans-serif', h1:{fontSize:'2rem',fontWeight:700}, h2:{fontSize:'1.75rem',fontWeight:600}, h3:{fontSize:'1.5rem',fontWeight:600}, h4:{fontSize:'1.25rem',fontWeight:600}, body1:{fontSize:'0.95rem'}, body2:{fontSize:'0.875rem'}, button:{textTransform:'none',fontWeight:600}},
  shape:{borderRadius:8},
  components:{MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{padding:'10px 20px',borderRadius:8}}},MuiTextField:{defaultProps:{variant:'outlined',size:'small'}},MuiPaper:{styleOverrides:{root:{backgroundImage:'none'}}},MuiTableCell:{styleOverrides:{head:{fontWeight:600,backgroundColor:'#F5F6F8'}}}},
});
