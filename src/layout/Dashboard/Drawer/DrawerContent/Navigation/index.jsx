import List from '@mui/material/List';
import menuItems from '../../../../../menu-items';
import NavItem from './NavItem';

export default function Navigation({ expanded, onNavigate }) {
  return (
    <List sx={{ px: 1, py: 2 }}>
      {menuItems.map((item) => (
        <NavItem key={item.url} item={item} expanded={expanded} onNavigate={onNavigate} />
      ))}
    </List>
  );
}
