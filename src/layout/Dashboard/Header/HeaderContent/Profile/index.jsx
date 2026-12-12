import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LogoutOutlined from '@mui/icons-material/LogoutOutlined';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { useAuthNotice } from '../../../../../contexts/auth-notice';
import authService from '../../../../../services/authService';

export default function Profile({ user }) {
  const navigate = useNavigate();
  const notify = useAuthNotice();
  const [anchor, setAnchor] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const name = user.name || 'Quản trị viên';

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await authService.logout();
      notify({ severity: 'success', message: 'Đã đăng xuất.' });
      navigate('/login', { replace: true });
    } catch (logoutError) {
      setAnchor(null);
      notify({ severity: 'error', message: logoutError.message });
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
    </>
  );
}
