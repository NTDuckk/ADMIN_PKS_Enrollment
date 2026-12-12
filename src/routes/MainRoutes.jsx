import { APP_DEFAULT_PATH } from '../config';
import DashboardLayout from '../layout/Dashboard';
import Dashboard from '../pages/dashboard';
import ProtectedRoute from './ProtectedRoute';

export default {
  element: <ProtectedRoute />,
  children: [{
    element: <DashboardLayout />,
    children: [
      { path: APP_DEFAULT_PATH, element: <Dashboard /> },
      { path: '/courses', lazy: () => import('../pages/management/course-management') },
      { path: '/subjects', lazy: () => import('../pages/management/subject-management') },
      { path: '/teachers', lazy: () => import('../pages/management/teacher-management') },
    ],
  }],
};
