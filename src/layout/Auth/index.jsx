import { Outlet } from 'react-router-dom';
import AuthWrapper from '../../sections/auth/AuthWrapper';

export default function AuthLayout() {
  return (
    <AuthWrapper>
      <Outlet />
    </AuthWrapper>
  );
}
