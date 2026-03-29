import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Landing from './pages/Landing'
import DashboardPage from './pages/DashboardPage'
import IrrigationPage from './pages/IrrigationPage'
import QualityPage from './pages/QualityPage'
import FertigationPage from './pages/FertigationPage'
import AIInsightsPage from './pages/AIInsightsPage'
import ZonesPage from './pages/ZonesPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ReportsPage from './pages/ReportsPage'
import AlertsPage from './pages/AlertsPage'
import SettingsPage from './pages/SettingsPage'
import { useAuthStore } from './store/useAuthStore'

function App() {
  const { isAuthenticated } = useAuthStore()

  return (
    <div className="relative min-h-screen">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route 
            path="/login" 
            element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/signup" 
            element={!isAuthenticated ? <Signup /> : <Navigate to="/dashboard" />} 
          />
          
          {/* Authenticated Startup Module Routes */}
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/irrigation" 
            element={isAuthenticated ? <IrrigationPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/quality" 
            element={isAuthenticated ? <QualityPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/fertigation" 
            element={isAuthenticated ? <FertigationPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/ai" 
            element={isAuthenticated ? <AIInsightsPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/zones" 
            element={isAuthenticated ? <ZonesPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/analytics" 
            element={isAuthenticated ? <AnalyticsPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/reports" 
            element={isAuthenticated ? <ReportsPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/alerts" 
            element={isAuthenticated ? <AlertsPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/settings" 
            element={isAuthenticated ? <SettingsPage /> : <Navigate to="/login" />} 
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
