import { Navigate, Outlet } from 'react-router-dom';
export const PrivateRouter: React.FC = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};
