import React from 'react';
import { 
  Settings as SettingsIcon, Bell, MapPin, 
  ShieldAlert, RefreshCw, Moon, ShieldCheck, 
  Trash2, Radio, Check, Smartphone, Volume2 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Settings() {
  const { settings, setSettings, resetAllData, addToast } = useApp();

  const handleToggle = (key) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast({
        type: "info",
        title: "Setting Updated",
        message: `${key} is now ${updated[key] ? 'ENABLED' : 'DISABLED'}.`
      });
      return updated;
    });
  };

  const handleModeChange = (mode) => {
    setSettings((prev) => ({ ...prev, navigationMode: mode }));
    addToast({
      type: "success",
      title: "Navigation Mode Changed",
      message: `Active profile set to ${mode === 'responder' ? 'Emergency Responder (Ambulance/Rescue)' : 'Citizen Commuter'}.`
    });
  };

  const handleThemeChange = (theme) => {
    setSettings((prev) => ({ ...prev, mapTheme: theme }));
    addToast({
      type: "info",
      title: "Map Theme Updated",
      message: `Map rendering set to ${theme === 'dark' ? 'Dark Tactical' : 'Standard Contrast'}.`
    });
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
            Settings & System Configuration
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent/20 text-accent-light border border-accent/30">
            Preferences
          </span>
        </div>
        <p className="text-sm text-text-secondary mt-1">
          Customize telemetry feeds, alert sensitivity, emergency responder priorities, and local data caching.
        </p>
      </div>

      {/* Navigation Mode Selector */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-6 shadow-card space-y-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent" />
            Navigation Profile Mode
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Select routing priority algorithms based on vehicle type and operational mandate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => handleModeChange('responder')}
            className={`p-4 rounded-xl border text-left transition-all relative ${
              settings.navigationMode === 'responder'
                ? "border-accent bg-accent/15 shadow-glow-accent ring-1 ring-accent"
                : "border-border-subtle bg-background-primary/60 hover:bg-background-hover"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                Emergency Responder
              </span>
              {settings.navigationMode === 'responder' && (
                <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-xs">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
            <h4 className="text-sm font-extrabold text-text-primary">Ambulance & Rescue Priority</h4>
            <p className="text-xs text-text-muted mt-1 leading-relaxed">
              Aggressively avoids 100% of flooded & collapsed road sectors, prioritizes elevated arterial expressways with green corridor clearance.
            </p>
          </button>

          <button
            onClick={() => handleModeChange('citizen')}
            className={`p-4 rounded-xl border text-left transition-all relative ${
              settings.navigationMode === 'citizen'
                ? "border-accent bg-accent/15 shadow-glow-accent ring-1 ring-accent"
                : "border-border-subtle bg-background-primary/60 hover:bg-background-hover"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                Citizen Commuter
              </span>
              {settings.navigationMode === 'citizen' && (
                <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-xs">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
            <h4 className="text-sm font-extrabold text-text-primary">Safe Civilian Transit</h4>
            <p className="text-xs text-text-muted mt-1 leading-relaxed">
              Provides safe driving routes, cautions against degraded or waterlogged roads, and offers early evacuation routing.
            </p>
          </button>
        </div>
      </div>

      {/* System Toggles Grid */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-6 shadow-card space-y-5">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Radio className="w-4 h-4 text-accent" />
            Telemetry & Notification Switches
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Control automated incident broadcasting and real-time GPS synchronization.
          </p>
        </div>

        <div className="divide-y divide-white/5 space-y-4">
          {/* Notifications Toggle */}
          <div className="flex items-center justify-between pt-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent/15 text-accent mt-0.5">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-primary">System Push Notifications</h4>
                <p className="text-[11px] text-text-muted">Receive live popups when new critical hazards are verified</p>
              </div>
            </div>
            <button
              onClick={() => handleToggle('notifications')}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.notifications ? "bg-accent" : "bg-background-primary border border-white/10"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.notifications ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Location Services Toggle */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-primary">Continuous Geolocation Tracking</h4>
                <p className="text-[11px] text-text-muted">Use device GPS to calculate proximity to nearby hazard zones</p>
              </div>
            </div>
            <button
              onClick={() => handleToggle('locationServices')}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.locationServices ? "bg-accent" : "bg-background-primary border border-white/10"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.locationServices ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Emergency Alerts Toggle */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-red-500/15 text-red-400 mt-0.5">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-primary">Emergency Flash Alerts</h4>
                <p className="text-[11px] text-text-muted">High-priority alerts for dam releases, flash floods and bridge closures</p>
              </div>
            </div>
            <button
              onClick={() => handleToggle('emergencyAlerts')}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.emergencyAlerts ? "bg-accent" : "bg-background-primary border border-white/10"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.emergencyAlerts ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Automatic Rerouting Toggle */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-purple-500/15 text-purple-400 mt-0.5">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-text-primary">Automatic Dynamic Rerouting</h4>
                <p className="text-[11px] text-text-muted">Instantly switch navigation path without prompting if route is blocked</p>
              </div>
            </div>
            <button
              onClick={() => handleToggle('autoRerouting')}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                settings.autoRerouting ? "bg-accent" : "bg-background-primary border border-white/10"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.autoRerouting ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Map Appearance Settings */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-6 shadow-card space-y-4">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Moon className="w-4 h-4 text-accent" />
            Map Visualization Theme
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Configure tile rendering style for optimal low-light and emergency operations.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleThemeChange('dark')}
            className={`p-3 rounded-xl border text-xs font-bold transition-all ${
              settings.mapTheme === 'dark'
                ? "border-accent bg-accent/20 text-text-primary shadow-glow-accent"
                : "border-border-subtle bg-background-primary text-text-secondary"
            }`}
          >
            🌙 Dark Tactical Radar (Recommended)
          </button>
          <button
            onClick={() => handleThemeChange('standard')}
            className={`p-3 rounded-xl border text-xs font-bold transition-all ${
              settings.mapTheme === 'standard'
                ? "border-accent bg-accent/20 text-text-primary shadow-glow-accent"
                : "border-border-subtle bg-background-primary text-text-secondary"
            }`}
          >
            ☀️ Standard High Contrast
          </button>
        </div>
      </div>

      {/* Data Management & Factory Reset */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-red-500/30 p-6 shadow-card space-y-4">
        <div>
          <h3 className="text-sm font-bold text-red-400 flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Reset & Local Data Management
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Restore original mock hazards, clear custom user reports, and reset local cache.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
          <p className="text-xs text-text-muted max-w-md">
            Clearing local storage will re-seed the default 8 disaster hazard nodes in Chennai without affecting core service engines.
          </p>

          <button
            onClick={resetAllData}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white text-xs font-bold border border-red-500/40 transition-colors shadow-lg"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data Baseline</span>
          </button>
        </div>
      </div>
    </div>
  );
}
