import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const getDashboardPath = (user) =>
  user?.onboardingComplete ? '/directory' : '/onboarding';

const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (user) {
    return <Navigate to={getDashboardPath(user)} replace />;
  }

  return children;
};

export { getDashboardPath };
export default GuestRoute;
