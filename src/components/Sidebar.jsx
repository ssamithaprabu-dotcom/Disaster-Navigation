import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Map, AlertTriangle, Bot, Navigation, BarChart3, 
  Settings, Shield, ChevronLeft, ChevronRight, Activity, 
  Radio, Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Sidebar({ isCollapsed, onToggle }) {
  const { hazards, settings } = useApp();
  const highRiskCount = hazards.filter(h => h.severity === "HIGH").length;

  const navItems = [
    {
      to: '/dashboard',
      label: 'Live Map',
      icon: Map,
      badge: `${hazards.length} Hazards`
    },
    {
      to: '/report',
      label: 'Report Hazard',
      icon: AlertTriangle,
      badge: 'Report'
    },
    {
      to: '/ai-analysis',
      label: 'AI Analysis',
      icon: Bot,
      badge: 'Vision AI'
    },
    {
      to: '/emergency',
      label: 'Emergency Route',
      icon: Navigation,
      badge: 'Safe Reroute',
      isHighlight: true
    },
    {
      to: '/disaster-dashboard',
      label: 'Disaster Dashboard',
      icon: BarChart3,
      badge: null
    },
    {
      to: '/settings',
      label: 'Settings',
      icon: Settings,
      badge: null
    },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-background-secondary/95 backdrop-blur-xl border-r border-border-subtle flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border-subtle">
        <NavLink to="/dashboard" className="flex items-center gap-3 overflow-hidden group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-glow-accent shrink-0 group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 fill-white/20" />
          </div>

          {!isCollapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-base font-extrabold text-text-primary tracking-tight font-sans flex items-center gap-1">
                SafeRoute <span className="text-accent font-black">AI</span>
              </span>
              <span className="text-[10px] text-text-muted font-medium truncate">
                Detect. Decide. Reroute.
              </span>
            </div>
          )}
        </NavLink>

        <button
          onClick={onToggle}
          className="hidden md:flex p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-background-hover transition-colors"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Responder Mode Banner if active */}
      {!isCollapsed && settings.navigationMode === 'responder' && (
        <div className="mx-3 mt-3 p-2 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="text-[11px] font-bold text-red-300 uppercase tracking-wide">
            Ambulance / Responder Mode
          </span>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-accent text-white shadow-glow-accent font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-background-card/80'
                }`
              }
              title={isCollapsed ? item.label : undefined}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-white' : item.isHighlight ? 'text-emerald-400' : 'text-text-muted group-hover:text-accent-light'
                    }`}
                  />

                  {!isCollapsed && (
                    <span className="truncate flex-1 font-sans">{item.label}</span>
                  )}

                  {!isCollapsed && item.isHighlight && !isActive && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      SAFE
                    </span>
                  )}

                  {/* Active Indicator Bar on collapsed view */}
                  {isCollapsed && isActive && (
                    <div className="absolute right-0 top-2 bottom-2 w-1 bg-white rounded-l" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Operational Telemetry Footer */}
      <div className="p-3 border-t border-border-subtle bg-background-primary/40">
        {!isCollapsed ? (
          <div className="p-3 rounded-xl bg-background-card/80 border border-border-subtle space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                <span className="font-bold text-text-primary">System Operational</span>
              </div>
              <Radio className="w-3.5 h-3.5 text-emerald-400" />
            </div>

            <div className="flex justify-between text-[11px] text-text-muted pt-1 border-t border-white/5">
              <span>Sector Status:</span>
              <span className="text-red-400 font-mono font-semibold">{highRiskCount} Critical</span>
            </div>

            <div className="text-[10px] text-text-muted">
              Last sensor sync: 2 min ago
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-glow-success" title="System Operational" />
          </div>
        )}
      </div>
    </aside>
  );
}
