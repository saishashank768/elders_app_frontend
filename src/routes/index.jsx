import { Navigate } from 'react-router-dom';
import { useAuth } from '@hooks/useAuth';

// Pages
import LoginPage from '@pages/LoginPage';
import HomePage from '@pages/HomePage';
import CreateRequestPage from '@pages/CreateRequestPage';
import RequestDetailPage from '@pages/RequestDetailPage';
import ProfilePage from '@pages/ProfilePage';
import NGODashboardPage from '@pages/NGODashboardPage';
import VolunteerDashboardPage from '@pages/VolunteerDashboardPage';
import AdminDashboardPage from '@pages/AdminDashboardPage';
import CSRPage from '@pages/CSRPage';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const routes = [
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/create-request',
    element: (
      <ProtectedRoute>
        <CreateRequestPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/request/:id',
    element: <RequestDetailPage />,
  },
  {
    path: '/profile',
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/ngo',
    element: (
      <ProtectedRoute requiredRole="ngo">
        <NGODashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/volunteer',
    element: (
      <ProtectedRoute requiredRole="volunteer">
        <VolunteerDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requiredRole="admin">
        <AdminDashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/csr',
    element: (
      <ProtectedRoute requiredRole="csr">
        <CSRPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
];

export default routes;
