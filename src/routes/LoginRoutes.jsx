import AuthLayout from '../layout/Auth';
import Login from '../pages/auth/Login';

export default {
  element: <AuthLayout />,
  children: [{ path: '/login', element: <Login /> }],
};
