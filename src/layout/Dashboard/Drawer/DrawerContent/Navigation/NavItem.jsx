import { NavLink } from 'react-router-dom';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

export default function NavItem({ item, expanded, onNavigate }) {
  const Icon = item.icon;

  return (
    <ListItem disablePadding>
      <ListItemButton
        component={NavLink}
        to={item.url}
        onClick={onNavigate}
        aria-label={item.title}
        title={expanded ? undefined : item.title}
        sx={{
          minHeight: 44,
          borderRadius: 1,
          justifyContent: expanded ? 'flex-start' : 'center',
          px: expanded ? 1.5 : 0,
          gap: 1.25,
          '&.active': {
            bgcolor: 'primary.dark',
            color: 'primary.contrastText',
            boxShadow: '0 8px 18px rgba(24, 63, 130, 0.20)',
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 0, color: 'inherit' }}><Icon fontSize="small" /></ListItemIcon>
        {expanded && <ListItemText primary={item.title} slotProps={{ primary: { fontWeight: 700 } }} />}
      </ListItemButton>
    </ListItem>
  );
}
