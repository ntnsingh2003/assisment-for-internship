import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './pages/LandingPage';
import MainDashboard from './pages/MainDashboard';
import DashboardScreen from './pages/DashboardScreen';
import ReportScreen from './pages/ReportScreen';
import ShareablePage from './pages/ShareablePage';
import SettingsScreen from './pages/SettingsScreen';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <DashboardProvider>
          <Routes>
            {/* Landing */}
            <Route path="/" element={<LandingPage />} />

            {/* Main dashboard (3-col: sidebar + chat + preview) */}
            <Route path="/dashboard" element={<MainDashboard />} />

            {/* Full dashboard view */}
            <Route path="/dashboard-view" element={<DashboardScreen />} />

            {/* Report */}
            <Route path="/report" element={<ReportScreen />} />

            {/* Shareable public page */}
            <Route path="/report/:id" element={<ShareablePage />} />

            {/* Settings */}
            <Route path="/settings" element={<SettingsScreen />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DashboardProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
