import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import authService from '../services/authService';

export default function ProtectedRoute() {
  const [session, setSession] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    authService.getSession(controller.signal).then(({ user }) => {
      if (!controller.signal.aborted) setSession({ user });
    }).catch((error) => {
      if (!controller.signal.aborted) setSession({ error: error.message });
    });

    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setSession(null);
    setAttempt((count) => count + 1);
  }

  if (session && !session.error) {
    return session.user ? <Outlet context={session.user} /> : <Navigate to="/login" replace />;
  }

  return (
    <Box sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 3 }}>
      {session?.error ? (
        <Alert severity="error" action={<Button onClick={retry} color="inherit">Thử lại</Button>}>
          {session.error}
        </Alert>
      ) : <CircularProgress aria-label="Đang kiểm tra phiên đăng nhập" />}
    </Box>
  );
}
