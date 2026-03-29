import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import DashboardPage from './pages/DashboardPage'
import IrrigationPage from './pages/IrrigationPage'
import QualityPage from './pages/QualityPage'
import FertigationPage from './pages/FertigationPage'
import AIInsightsPage from './pages/AIInsightsPage'
import ZonesPage from './pages/ZonesPage'
import RequestsPage from './pages/RequestsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ReportsPage from './pages/ReportsPage'
import AlertsPage from './pages/AlertsPage'
import SettingsPage from './pages/SettingsPage'
import { useAuthStore } from './store/useAuthStore'

// Comprehensive RBAC Wrapper
const ProtectedRoute: React.FC<{ element: React.ReactElement; requiredRole?: 'admin' | 'user' }> = ({ 
  element, 
  requiredRole 
}) => {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return element
}

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/"            element={<Landing />} />
      <Route path="/login"       element={<Login />} />
      <Route path="/signup"      element={<Signup />} />
      
      {/* Protected Operational Hub Routes */}
      <Route path="/dashboard"   element={<ProtectedRoute element={<DashboardPage />} />} />
      <Route path="/irrigation"  element={<ProtectedRoute element={<IrrigationPage />} />} />
      <Route path="/quality"     element={<ProtectedRoute element={<QualityPage />} />} />
      <Route path="/fertigation" element={<ProtectedRoute element={<FertigationPage />} />} />
      <Route path="/ai"          element={<ProtectedRoute element={<AIInsightsPage />} />} />
      <Route path="/zones"       element={<ProtectedRoute element={<ZonesPage />} />} />
      <Route path="/requests"    element={<ProtectedRoute element={<RequestsPage />} />} />
      <Route path="/alerts"      element={<ProtectedRoute element={<AlertsPage />} />} />

      {/* Global Admin Strategic Routes */}
      <Route path="/analytics"   element={<ProtectedRoute element={<AnalyticsPage />} requiredRole="admin" />} />
      <Route path="/reports"     element={<ProtectedRoute element={<ReportsPage />}   requiredRole="admin" />} />
      <Route path="/settings"    element={<ProtectedRoute element={<SettingsPage />}  requiredRole="admin" />} />
      
      <Route path="*"            element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
