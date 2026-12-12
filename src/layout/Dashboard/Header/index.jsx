import MenuOpenOutlined from '@mui/icons-material/MenuOpenOutlined';
import MenuOutlined from '@mui/icons-material/MenuOutlined';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Profile from './HeaderContent/Profile';

export default function Header({ user, open, sidebarWidth, onToggle }) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={(theme) => ({
        width: `calc(100% - ${sidebarWidth}px)`,
        transition: theme.transitions.create('width'),
        bgcolor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 8px 24px rgba(15, 31, 63, 0.04)',
      })}
    >
      <Toolbar sx={{ minHeight: '64px !important' }}>
        <IconButton
          edge="start"
          onClick={onToggle}
          aria-label={open ? 'Thu gọn menu' : 'Mở menu'}
          aria-expanded={open}
          aria-controls="admin-sidebar"
          sx={{ borderRadius: 1, color: 'primary.dark', bgcolor: 'primary.light' }}
        >
          {open ? <MenuOpenOutlined /> : <MenuOutlined />}
        </IconButton>
        <Box sx={{ flex: 1 }} />
        <Profile user={user} />
      </Toolbar>
    </AppBar>
  );
}
