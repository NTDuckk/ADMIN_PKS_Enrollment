import Paper from '@mui/material/Paper';

export default function AuthCard({ children }) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: 475,
        p: { xs: 3, sm: 5 },
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 18px 54px rgba(24, 63, 130, 0.10)',
      }}
    >
      {children}
    </Paper>
  );
}
