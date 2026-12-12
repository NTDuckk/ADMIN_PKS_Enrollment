import { createBrowserRouter, Navigate } from 'react-router-dom';
import { APP_DEFAULT_PATH } from '../config';
import LoginRoutes from './LoginRoutes';
import MainRoutes from './MainRoutes';

export default createBrowserRouter([
  LoginRoutes,
  MainRoutes,
  { path: '*', element: <Navigate to={APP_DEFAULT_PATH} replace /> },
]);
