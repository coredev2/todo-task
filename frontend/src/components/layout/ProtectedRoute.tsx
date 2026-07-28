import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { type ReactNode } from 'react';
import Spinner from '../common/Spinner';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <Spinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;