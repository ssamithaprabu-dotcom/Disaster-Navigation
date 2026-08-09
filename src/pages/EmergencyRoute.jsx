import React, { useState } from 'react';
import { 
  Navigation, ShieldCheck, AlertTriangle, ArrowRight, 
  MapPin, Hospital, HeartPulse, Flame, Shield, 
  Sparkles, Radio, Activity, RefreshCw, Eye 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RouteCard } from '../components/RouteCard';
import { RouteComparison } from '../components/RouteComparison';
import { MapView } from '../components/MapView';
import { EmergencyModeHUD } from '../components/EmergencyMode';
import { EMERGENCY_DESTINATIONS, DEFAULT_ORIGIN } from '../data/routes';

export function EmergencyRoute() {
  const { 
    hazards, 
    currentRoute, 
    selectedDestinationId, 
    updateActiveRoute, 
    isNavigating, 
    startLiveNavigation, 
    stopLiveNavigation, 
    settings 
  } = useApp();

  const [selectedDest, setSelectedDest] = useState(selectedDestinationId || "dest-1");
  const [activeRouteView, setActiveRouteView] = useState("safe"); // "safe" or "normal"

  const handleDestinationChange = (e) => {
    const destId = e.target.value;
    setSelectedDest(destId);
    updateActiveRoute(destId);
  };

  const handleCalculateRoute = () => {
    updateActiveRoute(selectedDest);
  };

  const normalRoute = currentRoute?.normalRoute;
  const safeRoute = currentRoute?.safeRoute;

  // Active waypoint coordinate during navigation simulation
  const activeWaypointCoords = isNavigating && safeRoute?.coordinates
    ? safeRoute.coordinates[Math.min(safeRoute.coordinates.length - 1, 2)]
    : null;

  return (
    <div className="space-y-6 pb-24">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Emergency Safe Routing
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Disaster Bypass Engine
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Find the fastest, risk-neutralized path that intelligently steers emergency responders and citizens around flooded & collapsed roads.
          </p>
        </div>

        {!isNavigating ? (
          <button
            onClick={startLiveNavigation}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-accent text-white text-sm font-black shadow-glow-success hover:opacity-95 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Navigation className="w-4 h-4 fill-white" />
            <span>🚑 Start Safe Navigation</span>
          </button>
        ) : (
          <button
            onClick={stopLiveNavigation}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white text-xs font-bold border border-red-500/40 transition-colors"
          >
            <span>Stop Navigation</span>
          </button>
        )}
      </div>

      {/* Origin & Destination Configurator Card */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Origin (5 cols) */}
          <div className="md:col-span-5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted block mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Origin (Starting Point)
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-background-primary/80 border border-border-subtle text-xs text-text-primary">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0" />
              <span className="font-semibold truncate">{DEFAULT_ORIGIN.name}</span>
            </div>
          </div>

          {/* Destination Selector (5 cols) */}
          <div className="md:col-span-5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted block mb-1.5 flex items-center gap-1">
              <Hospital className="w-3.5 h-3.5 text-emerald-400" />
              Emergency Destination
            </label>
            <select
              value={selectedDest}
              onChange={handleDestinationChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-background-primary/80 border border-border-subtle text-xs font-bold text-text-primary focus:outline-none focus:border-accent"
            >
              {EMERGENCY_DESTINATIONS.map((dest) => (
                <option key={dest.id} value={dest.id} className="bg-background-card text-text-primary font-medium">
                  {dest.name} — {dest.type}
                </option>
              ))}
            </select>
          </div>

          {/* Calculate Button (2 cols) */}
          <div className="md:col-span-2 pt-2 md:pt-5">
            <button
              onClick={handleCalculateRoute}
              className="w-full py-2.5 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold shadow-glow-accent transition-all flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Calculate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Dual Route Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Normal Unsafe Route Card */}
        <RouteCard
          route={normalRoute}
          isSafe={false}
          isSelected={activeRouteView === "normal"}
          onSelect={() => setActiveRouteView("normal")}
        />

        {/* AI Safe Route Card */}
        <RouteCard
          route={safeRoute}
          isSafe={true}
          isSelected={activeRouteView === "safe"}
          onSelect={() => setActiveRouteView("safe")}
        />
      </div>

      {/* Route Comparison Matrix */}
      <RouteComparison normalRoute={normalRoute} safeRoute={safeRoute} />

      {/* Interactive Emergency Leaflet Map */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">Multi-Route Emergency Map</h3>
              <p className="text-[11px] text-text-muted">
                Visualizing Normal trajectory (Red) intersecting flood hazard vs AI Safe bypass (Green/Purple)
              </p>
            </div>
          </div>

          {/* Map Legend */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-red-500 rounded" />
              <span className="text-text-muted">Normal (Unsafe)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-emerald-400 rounded shadow-glow-success" />
              <span className="text-emerald-400 font-bold">AI Safe Route</span>
            </div>
          </div>
        </div>

        {/* Leaflet Map Display */}
        <div className="h-[480px] sm:h-[540px] rounded-xl overflow-hidden border border-border-subtle">
          <MapView
            hazards={hazards}
            center={[13.0580, 80.2450]}
            zoom={13}
            height="100%"
            mapTheme={settings.mapTheme}
            showUserLocation={true}
            userLocation={[DEFAULT_ORIGIN.lat, DEFAULT_ORIGIN.lng]}
            showRoutes={true}
            normalRoute={normalRoute}
            safeRoute={safeRoute}
            activeWaypoint={activeWaypointCoords}
          />
        </div>
      </div>

      {/* Live Navigation Mode HUD when user clicks "Start Safe Navigation" */}
      {isNavigating && (
        <EmergencyModeHUD
          route={safeRoute}
          onExit={stopLiveNavigation}
        />
      )}
    </div>
  );
}
