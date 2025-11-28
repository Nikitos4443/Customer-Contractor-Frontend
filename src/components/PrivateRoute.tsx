import { Navigate } from 'react-router-dom';

const useAuth = () => {
  return { isAuthenticated: false };
};

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

