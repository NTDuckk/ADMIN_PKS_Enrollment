import { Link } from 'react-router-dom';
import SchoolOutlined from '@mui/icons-material/SchoolOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { APP_DEFAULT_PATH } from '../../config';

export default function Logo({ compact = false, to = APP_DEFAULT_PATH }) {
  return (
    <Box
      component={Link}
      to={to}
      aria-label="Enrollment Admin"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, color: 'text.primary', textDecoration: 'none' }}
    >
      <Box sx={{ display: 'grid', placeItems: 'center', width: 36, height: 36, borderRadius: 1, bgcolor: 'primary.dark', color: '#fff' }}>
        <SchoolOutlined fontSize="small" />
      </Box>
      {!compact && <Typography component="span" fontWeight={700}>Enrollment Admin</Typography>}
    </Box>
  );
}
