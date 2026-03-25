import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { Loader } from 'lucide-react';

const AdminRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#0A0B0D]">
                <Loader className="animate-spin text-blue-500" size={32} />
            </div>
        );
    }

    // Check if user is logged in AND has admin/manager/salesperson/technician role
    // Basic check: if not customer, allow access. Or specific roles.
    // For this tasks requirement: "admin modules to integrate everything".
    // Let's assume roles: 'admin', 'manager', 'salesperson', 'technician' have access.
    const allowedRoles = ['admin', 'manager', 'salesperson', 'technician'];

    if (!user || !allowedRoles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children ? children : <Outlet />;
};

export default AdminRoute;
