import Box from '@mui/material/Box';
import DrawerHeader from '../DrawerHeader';
import Navigation from './Navigation';

export default function DrawerContent({ expanded, onNavigate }) {
  return (
    <Box component="nav" id="admin-sidebar" aria-label="Điều hướng quản trị">
      <DrawerHeader expanded={expanded} />
      <Navigation expanded={expanded} onNavigate={onNavigate} />
    </Box>
  );
}
