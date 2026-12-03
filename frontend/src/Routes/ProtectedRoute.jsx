import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-slate-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated || !user) {
    // If route requires ADMIN role exclusively, redirect to dedicated /admin/login
    if (allowedRoles.includes('ADMIN') && !allowedRoles.includes('CUSTOMER') && !allowedRoles.includes('PROVIDER')) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Authenticated but does not have the required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Admin routes forbidden to customer/provider
    if (allowedRoles.includes('ADMIN') && user.role !== 'ADMIN') {
      return <Navigate to="/admin/login" replace />;
    }

    // Role-specific home redirection
    if (user.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'PROVIDER') return <Navigate to="/provider/dashboard" replace />;
    return <Navigate to="/customer/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
