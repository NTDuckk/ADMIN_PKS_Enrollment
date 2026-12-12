import Box from '@mui/material/Box';

export default function AuthBackground() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        background: 'radial-gradient(ellipse at 12% 14%, #e2ebfb 0%, transparent 54%), linear-gradient(145deg, #f4f7fb, #eef3fa)',
      }}
    />
  );
}
