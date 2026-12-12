import { APP_DEFAULT_PATH } from '../config';
import DashboardLayout from '../layout/Dashboard';
import Dashboard from '../pages/dashboard';
import ProtectedRoute from './ProtectedRoute';

export default {
  element: <ProtectedRoute />,
  children: [{
    element: <DashboardLayout />,
    children: [{ path: APP_DEFAULT_PATH, element: <Dashboard /> }],
  }],
};
