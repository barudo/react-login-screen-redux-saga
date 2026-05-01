import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#42b8a8',
      dark: '#2e9589',
    },
    text: {
      primary: '#5f6368',
      secondary: '#8d9096',
    },
    background: {
      default: '#ffffff',
    },
  },
  typography: {
    fontFamily: ['Roboto', 'Arial', 'sans-serif'].join(','),
    button: {
      fontWeight: 700,
      letterSpacing: 1.6,
    },
  },
  shape: {
    borderRadius: 4,
  },
});
