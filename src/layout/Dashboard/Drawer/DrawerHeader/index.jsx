import Box from '@mui/material/Box';
import Logo from '../../../../components/logo';

export default function DrawerHeader({ expanded }) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: expanded ? 'flex-start' : 'center',
        alignItems: 'center',
        minHeight: 64,
        px: expanded ? 2 : 0,
        borderBottom: '1px solid',
        borderColor: 'divider',
        whiteSpace: 'nowrap',
      }}
    >
      <Logo compact={!expanded} />
    </Box>
  );
}
