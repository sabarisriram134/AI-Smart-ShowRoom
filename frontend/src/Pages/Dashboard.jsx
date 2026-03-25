import React from 'react';
import { useAuth } from '../Context/AuthContext';
import AdminDashboard from './AdminDashboard'; // Renamed file
import UserDashboard from './UserDashboard';

const Dashboard = () => {
    const { user } = useAuth();

    // Define User Roles that see UserDashboard
    // Default to UserDashboard for 'customer'.
    // 'admin', 'manager', 'salesperson', 'technician' see AdminDashboard.

    const isCustomer = user?.role === 'customer';

    if (isCustomer) {
        return <UserDashboard />;
    }

    return <AdminDashboard />;
};

export default Dashboard;
