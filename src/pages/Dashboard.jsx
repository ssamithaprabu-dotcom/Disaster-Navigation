import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, Ban, Flame, ShieldCheck, 
  Layers, Filter, PlusCircle, Navigation, Radio 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatsCard } from '../components/StatsCard';
import { RouteAlertCard } from '../components/AlertCard';
import { MapView } from '../components/MapView';
import { HazardList } from '../components/HazardList';
import { DISASTER_STATS } from '../data/analytics';

export function Dashboard() {
  const navigate = useNavigate();
  const { hazards, selectedHazard, selectHazard, settings } = useApp();

  // Dynamic statistics calculated from live state
  const highRiskCount = hazards.filter(h => h.severity === "HIGH" || h.severity === "CRITICAL").length;
  const blockedCount = hazards.filter(h => h.status === "BLOCKED").length;

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header with Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Live Disaster Map
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent/20 text-accent-light border border-accent/30 flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
              Real-time Feeds
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Real-time road hazard monitoring, computer vision risk detection, and safe emergency rerouting
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => navigate('/report')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-bold shadow-glow-accent transition-all duration-200 hover:scale-[1.02]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Report Road Hazard</span>
          </button>

          <button
            onClick={() => navigate('/emergency')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background-card hover:bg-background-hover text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>Safe Route</span>
          </button>
        </div>
      </div>

      {/* Top 4 Statistics KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatsCard
          title="Active Hazards"
          value={hazards.length}
          trend="+3 today"
          icon={ShieldAlert}
          accentColor="accent"
          onClick={() => {}}
        />

        <StatsCard
          title="Blocked Roads"
          value={blockedCount}
          trend="+1 recently"
          icon={Ban}
          accentColor="danger"
          onClick={() => {}}
        />

        <StatsCard
          title="High Risk Zones"
          value={highRiskCount}
          trend="2 critical"
          icon={Flame}
          accentColor="warning"
          onClick={() => {}}
        />

        <StatsCard
          title="Safe Routes"
          value={DISASTER_STATS.safeRoutesAvailable}
          trend="Available"
          icon={ShieldCheck}
          accentColor="success"
          onClick={() => navigate('/emergency')}
        />
      </div>

      {/* Prominent Proactive Route Hazard Alert */}
      <RouteAlertCard
        title="⚠️ Hazard Detected On Your Route"
        message="A critical flash flood road blockage has been detected 1.2 km ahead on Anna Salai. Light and medium vehicles are unable to pass."
        hazardType="Flood"
        severity="HIGH"
        actionText="View Safe Route"
        targetRoute="/emergency"
      />

      {/* Main Map & Live Hazards Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leaflet Interactive Map Area (8 cols) */}
        <div className="lg:col-span-8 h-[550px] sm:h-[620px]">
          <MapView
            hazards={hazards}
            selectedHazard={selectedHazard}
            onSelectHazard={selectHazard}
            center={[13.0569, 80.2425]} // Centered on Chennai
            zoom={13}
            mapTheme={settings.mapTheme}
            showUserLocation={true}
          />
        </div>

        {/* Active Hazards Side Panel (4 cols) */}
        <div className="lg:col-span-4 h-[550px] sm:h-[620px]">
          <HazardList
            hazards={hazards}
            selectedHazard={selectedHazard}
            onSelectHazard={selectHazard}
            onReroute={() => navigate('/emergency')}
          />
        </div>
      </div>
    </div>
  );
}
