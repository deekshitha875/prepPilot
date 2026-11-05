import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import useAuthStore from './store/authStore';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Platforms from './pages/platforms/Platforms';
import ProblemTracker from './pages/tracker/ProblemTracker';
import RevisionCenter from './pages/revision/RevisionCenter';
import Performance from './pages/performance/Performance';
import SolutionVault from './pages/vault/SolutionVault';
import Assessment from './pages/assessment/Assessment';
import StudyPlanner from './pages/planner/StudyPlanner';
import Notifications from './pages/notifications/Notifications';
import Profile from './pages/profile/Profile';
import Roadmap from './pages/roadmap/Roadmap';
import TopicHub from './pages/topics/TopicHub';
import CareerSetup from './pages/career/CareerSetup';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}

function AppRoutes() {
  const { initAuth } = useAuthStore();
  const location = useLocation();

  useEffect(() => { initAuth(); }, []);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/platforms" element={<PrivateRoute><Platforms /></PrivateRoute>} />
        <Route path="/tracker" element={<PrivateRoute><ProblemTracker /></PrivateRoute>} />
        <Route path="/revision" element={<PrivateRoute><RevisionCenter /></PrivateRoute>} />
        <Route path="/performance" element={<PrivateRoute><Performance /></PrivateRoute>} />
        <Route path="/vault" element={<PrivateRoute><SolutionVault /></PrivateRoute>} />
        <Route path="/assessment" element={<PrivateRoute><Assessment /></PrivateRoute>} />
        <Route path="/planner" element={<PrivateRoute><StudyPlanner /></PrivateRoute>} />
        <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/career-setup" element={<PrivateRoute><CareerSetup /></PrivateRoute>} />
        <Route path="/roadmap" element={<PrivateRoute><Roadmap /></PrivateRoute>} />
        <Route path="/topics" element={<PrivateRoute><TopicHub /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500, background: '#1A1A18', color: '#FAFAF9', border: '1px solid rgba(255,255,255,0.1)' },
          success: { iconTheme: { primary: '#4ADE80', secondary: '#09090B' } },
          error: { iconTheme: { primary: '#F87171', secondary: '#09090B' } },
        }}
      />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}
