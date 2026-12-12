import Drawer from '@mui/material/Drawer';
import { DRAWER_WIDTH } from '../../../config';
import DrawerContent from './DrawerContent';
import MiniDrawerStyled from './MiniDrawerStyled';

export default function DashboardDrawer({ desktop, open, onClose }) {
  if (desktop) {
    return (
      <MiniDrawerStyled variant="permanent" expanded={open}>
        <DrawerContent expanded={open} />
      </MiniDrawerStyled>
    );
  }

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: DRAWER_WIDTH } } }}
    >
      <DrawerContent expanded onNavigate={onClose} />
    </Drawer>
  );
}
