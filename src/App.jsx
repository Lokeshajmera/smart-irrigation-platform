import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import { Login, Signup } from './pages/Auth';
import FarmMap from './pages/FarmMap';
import SensorMonitoring from './pages/SensorMonitoring';
import AICropIntelligence from './pages/AICropIntelligence';
import IrrigationControl from './pages/IrrigationControl';
import Recommendations from './pages/Recommendations';
import AlertsNotifications from './pages/AlertsNotifications';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import GovernmentSchemes from './pages/GovernmentSchemes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Dashboard Routes */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="map" element={<FarmMap />} />
          <Route path="sensors" element={<SensorMonitoring />} />
          <Route path="irrigation" element={<IrrigationControl />} />
          <Route path="insights" element={<AICropIntelligence />} />
          <Route path="recommendations" element={<Recommendations />} />
          <Route path="schemes" element={<GovernmentSchemes />} />
          <Route path="alerts" element={<AlertsNotifications />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
