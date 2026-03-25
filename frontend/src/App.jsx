import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './Context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import SmartAdvisorChatbot from './components/SmartAdvisorChatbot';
import { usePOMA } from './poma/hooks';
import './index.css';
import AdminRoute from './components/AdminRoute';

// Pages
import Home from './Pages/Home';
import Login from './Pages/Login';
import Dashboard from './Pages/Dashboard';
import Profile from './Pages/Profile';
import BuyingAssistant from './Pages/BuyingAssistant';
import ComparisionBoard from './Pages/ComparisionBoard';
import Sales from './Pages/Sales';
import ServiceQueue from './Pages/ServiceQueue';
import Tickets from './Pages/Tickets';
import InventoryManager from './Pages/InventoryManager';
import Register from './Pages/Register';
import Booking from './Pages/Booking';
import Payment from './Pages/Payment';

/**
 * POMA Page Transition Wrapper
 * Wraps each page in a reveal animation on route change.
 * Uses the location key to re-trigger on every navigation.
 */
function POMAPageWrapper({ children }) {
  const location = useLocation();
  const { ref } = usePOMA('REVEAL', {
    autoPlay: true,
    distance: 6,
    axis: 'Y',
  });

  return (
    <div ref={ref} key={location.pathname} data-poma-page>
      {children}
    </div>
  );
}

function AppRoutes() {
  return (
    <POMAPageWrapper>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/buying-assistant" element={<ProtectedRoute><BuyingAssistant /></ProtectedRoute>} />
        <Route path="/comparison" element={<ProtectedRoute><ComparisionBoard /></ProtectedRoute>} />
        <Route path="/sales" element={<AdminRoute><Sales /></AdminRoute>} />
        <Route path="/service-queue" element={<AdminRoute><ServiceQueue /></AdminRoute>} />
        <Route path="/tickets" element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
        <Route path="/inventory" element={<ProtectedRoute><InventoryManager /></ProtectedRoute>} />
        <Route path="/booking/:id" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
        <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </POMAPageWrapper>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <SmartAdvisorChatbot />
      </Router>
    </AuthProvider>
  );
}

export default App;
