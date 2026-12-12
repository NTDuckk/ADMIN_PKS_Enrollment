import { useState } from 'react';
import { Outlet, useOutletContext } from 'react-router-dom';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from '../../config';
import Drawer from './Drawer';
import Header from './Header';

export default function DashboardLayout() {
  const user = useOutletContext();
  const desktop = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const open = desktop ? desktopExpanded : mobileOpen;
  const sidebarWidth = desktop ? (open ? DRAWER_WIDTH : MINI_DRAWER_WIDTH) : 0;

  function toggleDrawer() {
    const setOpen = desktop ? setDesktopExpanded : setMobileOpen;
    setOpen((previous) => !previous);
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      <Header user={user} open={open} sidebarWidth={sidebarWidth} onToggle={toggleDrawer} />
      <Drawer desktop={desktop} open={open} onClose={() => setMobileOpen(false)} />
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <Toolbar sx={{ minHeight: '64px !important' }} />
        <Outlet />
      </Box>
    </Box>
  );
}
