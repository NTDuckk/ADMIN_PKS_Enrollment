import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    primary: { main: '#2357a5', dark: '#183f82', light: '#eaf1fc' },
    background: { default: '#f4f7fb', paper: '#fff' },
    text: { primary: '#16273e', secondary: '#52647b' },
    divider: '#dce4ef',
  },
  typography: {
    fontFamily: '"Public Sans", Arial, sans-serif',
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 8 },
});
