import React, { useState } from 'react';
import { 
  AlertTriangle, MapPin, Sparkles, 
  ShieldCheck, ArrowLeft, Bot, Info 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HazardReportForm } from '../components/HazardReportForm';
import { MapView } from '../components/MapView';
import { useApp } from '../context/AppContext';

export function ReportHazard() {
  const navigate = useNavigate();
  const { hazards, settings } = useApp();
  const [pickedLocation, setPickedLocation] = useState(null);

  const handleMapClick = (coords) => {
    setPickedLocation(coords);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Report a Road Hazard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Crowdsource & Sensor Ingestion
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Help emergency teams, ambulances, and drivers stay safe by reporting damaged or blocked road conditions.
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-background-card hover:bg-background-hover text-text-secondary hover:text-text-primary text-xs font-semibold border border-border-subtle transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Live Map</span>
        </button>
      </div>

      {/* Main Grid: Form on Left (7 cols), Interactive Map Assistant on Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reporting Form (7 cols) */}
        <div className="lg:col-span-7">
          <HazardReportForm onLocationPickRequest={() => {}} />
        </div>

        {/* Interactive Coordinate Picker Map (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-4 shadow-card">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-text-primary">Click Map to Pin Location</h3>
                  <p className="text-[10px] text-text-muted">Select exact disaster coordinates</p>
                </div>
              </div>
              {pickedLocation && (
                <span className="text-[10px] font-mono text-accent-light px-2 py-0.5 rounded bg-accent/15 border border-accent/30">
                  {pickedLocation.lat}, {pickedLocation.lng}
                </span>
              )}
            </div>

            <div className="h-[360px] rounded-xl overflow-hidden border border-border-subtle">
              <MapView
                hazards={hazards}
                center={[13.0569, 80.2425]}
                zoom={12}
                height="100%"
                mapTheme={settings.mapTheme}
                onMapClick={handleMapClick}
                pickedLocation={pickedLocation}
                showUserLocation={true}
              />
            </div>
          </div>

          {/* AI Automated Pipeline Explainer */}
          <div className="bg-gradient-to-br from-indigo-950/40 via-background-card to-background-card rounded-2xl border border-accent/30 p-4 text-xs space-y-2.5">
            <div className="flex items-center gap-2 text-accent-light font-bold">
              <Bot className="w-4 h-4" />
              <span>How SafeRoute AI Verification Works</span>
            </div>
            <p className="text-text-secondary leading-relaxed">
              When you submit an image, our simulated deep learning vision network segments water surfaces, calculates flood depth heuristics, detects physical road cave-ins, and scores confidence before updating city-wide emergency route matrices.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Instant sync with first-responder command networks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
