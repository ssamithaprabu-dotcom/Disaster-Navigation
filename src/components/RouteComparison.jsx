import React from 'react';
import { Check, X, ShieldAlert, ShieldCheck, Sparkles, Navigation, Clock, Gauge } from 'lucide-react';

export function RouteComparison({ normalRoute, safeRoute }) {
  if (!normalRoute || !safeRoute) return null;

  return (
    <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card">
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">Route Analysis Comparison</h3>
            <p className="text-[11px] text-text-muted">Direct path vs AI disaster-aware bypass</p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          AI Protection Active
        </span>
      </div>

      {/* Comparison Grid Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-text-muted border-b border-white/5">
              <th className="text-left py-2 font-medium">Metric Parameter</th>
              <th className="text-center py-2 font-semibold text-red-400">Normal Route</th>
              <th className="text-center py-2 font-bold text-emerald-400 bg-emerald-500/5 rounded-t-lg">Safe AI Route</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            <tr>
              <td className="py-2.5 text-text-secondary font-medium flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-text-muted" />
                Estimated Travel Time
              </td>
              <td className="text-center py-2.5 font-semibold text-text-primary">
                {normalRoute.eta}
              </td>
              <td className="text-center py-2.5 font-bold text-emerald-400 bg-emerald-500/5">
                {safeRoute.eta} <span className="text-[10px] text-text-muted">(+5m for safety)</span>
              </td>
            </tr>

            <tr>
              <td className="py-2.5 text-text-secondary font-medium flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-text-muted" />
                Total Distance
              </td>
              <td className="text-center py-2.5 text-text-primary font-medium">
                {normalRoute.distance}
              </td>
              <td className="text-center py-2.5 font-bold text-text-primary bg-emerald-500/5">
                {safeRoute.distance}
              </td>
            </tr>

            <tr>
              <td className="py-2.5 text-text-secondary font-medium flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-text-muted" />
                Risk Assessment
              </td>
              <td className="text-center py-2.5 font-bold text-red-400">
                HIGH RISK
              </td>
              <td className="text-center py-2.5 font-bold text-emerald-400 bg-emerald-500/5">
                LOW RISK
              </td>
            </tr>

            <tr>
              <td className="py-2.5 text-text-secondary font-medium flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-text-muted" />
                Hazards Intersected
              </td>
              <td className="text-center py-2.5 font-bold text-red-400">
                {normalRoute.hazardsCount || 2} Active Hazards
              </td>
              <td className="text-center py-2.5 font-bold text-emerald-400 bg-emerald-500/5">
                0 (Zero Obstructions)
              </td>
            </tr>

            <tr>
              <td className="py-2.5 text-text-secondary font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-text-muted" />
                Emergency Viability
              </td>
              <td className="text-center py-2.5 text-red-400 font-bold flex items-center justify-center gap-1">
                <X className="w-4 h-4 text-red-400" />
                <span>Unsafe (Passage Blocked)</span>
              </td>
              <td className="text-center py-2.5 text-emerald-400 font-bold bg-emerald-500/5">
                <div className="flex items-center justify-center gap-1">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Recommended</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary Highlight Message */}
      <div className="mt-4 p-3 rounded-xl bg-accent/15 border border-accent/30 text-xs text-text-primary flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent-light shrink-0" />
        <span>
          <strong className="text-accent-light">Intelligent Rerouting:</strong> The SafeRoute AI algorithm bypasses {normalRoute.hazardsCount || 2} active critical hazard zones by routing via elevated, cleared transit corridors.
        </span>
      </div>
    </div>
  );
}
