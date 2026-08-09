import React from 'react';
import { 
  AlertTriangle, ShieldCheck, Clock, MapPin, 
  Flame, CheckCircle2, XCircle, Navigation, Sparkles 
} from 'lucide-react';
import { RiskBadge, StatusBadge } from './RiskBadge';

export function RouteCard({ route, isSafe = false, isSelected = false, onSelect }) {
  if (!route) return null;

  const isHighRisk = route.risk === "HIGH" || !isSafe;

  return (
    <div
      onClick={onSelect}
      className={`rounded-2xl p-5 border transition-all duration-300 relative overflow-hidden cursor-pointer ${
        isSafe
          ? "bg-gradient-to-b from-background-card to-emerald-950/20 border-emerald-500/40 shadow-glow-success"
          : "bg-gradient-to-b from-background-card to-red-950/20 border-red-500/40 shadow-glow-danger"
      }`}
    >
      {/* Top Accent Strip */}
      <div
        className={`absolute top-0 left-0 right-0 h-1.5 ${
          isSafe ? "bg-gradient-to-r from-emerald-500 via-accent to-emerald-400" : "bg-red-500"
        }`}
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-4 pt-1">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl border shrink-0 ${
              isSafe
                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                : "bg-red-500/20 text-red-400 border-red-500/30"
            }`}
          >
            {isSafe ? <ShieldCheck className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              {isSafe ? "AI OPTIMIZED ROUTE" : "DIRECT / TRADITIONAL ROUTE"}
            </span>
            <h3 className="text-base font-extrabold text-text-primary">
              {isSafe ? "AI SAFE ROUTE" : "NORMAL ROUTE"}
            </h3>
          </div>
        </div>

        <StatusBadge status={route.status} size="md" />
      </div>

      {/* Primary Metrics (ETA, Distance, Risk) */}
      <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-background-primary/70 border border-white/5 mb-4 text-center">
        <div>
          <span className="text-[10px] uppercase font-bold text-text-muted block">ETA</span>
          <span className="text-lg font-black text-text-primary font-sans">{route.eta}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-text-muted block">Distance</span>
          <span className="text-lg font-black text-text-primary font-sans">{route.distance}</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-text-muted block">Risk Level</span>
          <span className={`text-base font-black ${isSafe ? "text-emerald-400" : "text-red-400"}`}>
            {route.risk}
          </span>
        </div>
      </div>

      {/* Narrative Alert / Advantage */}
      <div
        className={`p-3 rounded-xl border text-xs leading-relaxed mb-4 ${
          isSafe
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
            : "bg-red-500/10 border-red-500/20 text-red-300"
        }`}
      >
        <p className="font-semibold flex items-center gap-1.5 mb-1">
          {isSafe ? (
            <>
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Recommended for Emergency Response</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>Hazard Detected On Route</span>
            </>
          )}
        </p>
        <p className="text-[11px] opacity-90">
          {isSafe ? route.advantageText : route.warningText}
        </p>
      </div>

      {/* Hazards Intersected Count */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5">
        <span className="text-text-muted">Active Hazards on Path:</span>
        <span className={`font-mono font-bold ${isSafe ? "text-emerald-400" : "text-red-400"}`}>
          {route.hazardsCount} Hazard{route.hazardsCount === 1 ? "" : "s"}
        </span>
      </div>
    </div>
  );
}
