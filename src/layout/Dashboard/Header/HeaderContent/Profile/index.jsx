import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import authService from '../../../../../services/authService';

export default function Profile({ user }) {
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState(null);
  const name = user.name || 'Quản trị viên';

  async function handleLogout() {
    setSigningOut(true);
    setError(null);
    try {
      await authService.logout();
      navigate('/login', { replace: true });
    } catch (logoutError) {
      setAnchor(null);
      setError(logoutError.message);
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <>
      <Button
        id="admin-profile-button"
        aria-label="Tài khoản quản trị"
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        aria-controls={anchor ? 'admin-profile-menu' : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
        color="inherit"
        sx={{ minWidth: 0, gap: 1, maxWidth: '100%' }}
      >
        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.light', color: 'primary.dark', fontWeight: 700 }}>
          {name.trim().charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="body2" fontWeight={700} noWrap sx={{ display: { xs: 'none', sm: 'block' }, maxWidth: 180 }}>
          {name}
        </Typography>
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        slotProps={{ list: { id: 'admin-profile-menu', 'aria-labelledby': 'admin-profile-button' } }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleLogout} disabled={signingOut}>
          <ListItemIcon><LogoutOutlined fontSize="small" /></ListItemIcon>
          {signingOut ? 'Đang đăng xuất…' : 'Đăng xuất'}
        </MenuItem>
      </Menu>
      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ position: 'fixed', top: 72, right: 16, maxWidth: 'calc(100vw - 32px)' }}>
          {error}
        </Alert>
      )}
    </>
  );
}
