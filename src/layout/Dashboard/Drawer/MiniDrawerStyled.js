import Drawer from '@mui/material/Drawer';
import { styled } from '@mui/material/styles';
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from '../../../config';

export default styled(Drawer, {
  shouldForwardProp: (prop) => prop !== 'expanded',
})(({ theme, expanded }) => {
  const width = expanded ? DRAWER_WIDTH : MINI_DRAWER_WIDTH;
  const transition = theme.transitions.create('width');

  return {
    width,
    transition,
    flexShrink: 0,
    '& .MuiDrawer-paper': {
      width,
      transition,
      boxSizing: 'border-box',
      overflowX: 'hidden',
      boxShadow: '8px 0 24px rgba(15, 31, 63, 0.04)',
    },
  };
});
