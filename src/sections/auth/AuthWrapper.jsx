import Box from '@mui/material/Box';
import Logo from '../../components/logo';
import AuthBackground from './AuthBackground';
import AuthCard from './AuthCard';

export default function AuthWrapper({ children }) {
  return (
    <Box
      component="main"
      sx={{ position: 'relative', isolation: 'isolate', minHeight: '100dvh', display: 'grid', placeItems: 'center', px: 2, pt: 11, pb: 5 }}
    >
      <AuthBackground />
      <Box sx={{ position: 'absolute', top: 24, left: { xs: 16, sm: 24 } }}>
        <Logo to="/login" />
      </Box>
      <AuthCard>{children}</AuthCard>
    </Box>
  );
}
