import { createContext, useContext, useState } from 'react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

const AuthNoticeContext = createContext(null);

export function AuthNoticeProvider({ children }) {
  const [notice, setNotice] = useState(null);
  const close = () => setNotice(null);

  return (
    <AuthNoticeContext.Provider value={setNotice}>
      {children}
      <Snackbar open={Boolean(notice)} autoHideDuration={5000} onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        {notice && <Alert severity={notice.severity} onClose={close}
          role={notice.severity === 'error' ? 'alert' : 'status'}>{notice.message}</Alert>}
      </Snackbar>
    </AuthNoticeContext.Provider>
  );
}

export function useAuthNotice() {
  return useContext(AuthNoticeContext);
}
