import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowRight, ShieldCheck, Waves } from 'lucide-react';
import { RiskBadge } from './RiskBadge';

export function RouteAlertCard({
  title = "Hazard Detected On Your Route",
  message = "A flooded road has been detected 1.2 km ahead on Anna Salai corridor.",
  hazardType = "Flood",
  severity = "HIGH",
  onAction,
  actionText = "View Safe Route",
  targetRoute = "/emergency"
}) {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else if (targetRoute) {
      navigate(targetRoute);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-red-500/30 bg-gradient-to-r from-red-950/40 via-background-card to-background-card p-4 sm:p-5 shadow-[0_0_25px_rgba(239,68,68,0.15)]">
      {/* Background glowing indicator */}
      <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />
      <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 shrink-0 animate-pulse">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h4 className="text-base font-bold text-text-primary flex items-center gap-2">
                {title}
              </h4>
              <RiskBadge severity={severity} size="sm" />
            </div>

            <p className="text-sm text-text-secondary max-w-2xl leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
          <button
            onClick={handleAction}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-accent to-accent-hover text-white text-sm font-semibold shadow-glow-accent hover:opacity-95 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{actionText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
