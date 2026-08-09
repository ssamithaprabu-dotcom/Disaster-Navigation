import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';

import { Dashboard } from './pages/Dashboard';
import { ReportHazard } from './pages/ReportHazard';
import { AIAnalysis } from './pages/AIAnalysis';
import { EmergencyRoute } from './pages/EmergencyRoute';
import { DisasterDashboard } from './pages/DisasterDashboard';
import { Settings } from './pages/Settings';

function Layout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'Live Disaster Map';
      case '/report':
        return 'Report Road Hazard';
      case '/ai-analysis':
        return 'AI Hazard Detection';
      case '/emergency':
        return 'Emergency Safe Routing';
      case '/disaster-dashboard':
        return 'Disaster Intelligence';
      case '/settings':
        return 'System Settings';
      default:
        return 'SafeRoute AI';
    }
  };

  return (
    <div className="min-h-screen bg-background-primary flex flex-col font-sans selection:bg-accent selection:text-white">
      {/* Desktop & Tablet Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Mobile Drawer Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        >
          <div
            className="w-64 h-full bg-background-secondary p-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar
              isCollapsed={false}
              onToggle={() => setIsMobileSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Layout Container */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
        }`}
      >
        <Navbar
          onMobileMenuToggle={() => setIsMobileSidebarOpen(true)}
          pageTitle={getPageTitle()}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/report" element={<ReportHazard />} />
            <Route path="/ai-analysis" element={<AIAnalysis />} />
            <Route path="/emergency" element={<EmergencyRoute />} />
            <Route path="/disaster-dashboard" element={<DisasterDashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      {/* Global Floating Toast Container */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AppProvider>
  );
}
