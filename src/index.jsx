import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import '@fontsource/public-sans/700.css';
import { AuthNoticeProvider } from './contexts/auth-notice';
import router from './routes';
import theme from './themes';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthNoticeProvider><RouterProvider router={router} /></AuthNoticeProvider>
    </ThemeProvider>
  </StrictMode>
);
