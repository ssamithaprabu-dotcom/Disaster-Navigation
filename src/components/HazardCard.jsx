import React from 'react';
import { 
  Waves, AlertOctagon, ShieldAlert, CloudRain, Trees, 
  Mountain, Hammer, Ban, AlertTriangle, MapPin, Clock, 
  ChevronRight, Navigation2, CheckCircle 
} from 'lucide-react';
import { RiskBadge, StatusBadge } from './RiskBadge';
import { ConfidenceBar } from './ConfidenceBar';

export const getHazardIcon = (type) => {
  switch (type) {
    case 'Flood': return Waves;
    case 'Road Collapse': return AlertOctagon;
    case 'Debris': return ShieldAlert;
    case 'Waterlogging': return CloudRain;
    case 'Fallen Tree': return Trees;
    case 'Landslide': return Mountain;
    case 'Bridge Damage': return Hammer;
    case 'Blocked Road': return Ban;
    case 'Clear Road': return CheckCircle;
    default: return AlertTriangle;
  }
};

export function HazardCard({ hazard, isSelected, onClick, onReroute }) {
  const Icon = getHazardIcon(hazard.type);

  const getBorderColor = () => {
    if (isSelected) return "border-accent shadow-[0_0_20px_rgba(108,92,231,0.35)] bg-background-card/95";
    if (hazard.severity === "HIGH") return "hover:border-red-500/40 border-border-subtle";
    if (hazard.severity === "MEDIUM") return "hover:border-amber-500/40 border-border-subtle";
    return "hover:border-emerald-500/40 border-border-subtle";
  };

  const getIconColor = () => {
    if (hazard.severity === "HIGH") return "bg-red-500/15 text-red-400 border-red-500/30";
    if (hazard.severity === "MEDIUM") return "bg-amber-500/15 text-amber-400 border-amber-500/30";
    return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  };

  return (
    <div
      onClick={onClick}
      className={`group relative rounded-xl p-4 transition-all duration-200 cursor-pointer border bg-background-card/85 backdrop-blur-md ${getBorderColor()}`}
    >
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-start gap-2.5">
          <div className={`p-2 rounded-lg border ${getIconColor()} shrink-0`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-text-primary group-hover:text-accent-light transition-colors flex items-center gap-1.5">
              {hazard.type}
            </h4>
            <p className="text-xs text-text-secondary flex items-center gap-1 mt-0.5 font-medium line-clamp-1">
              <MapPin className="w-3 h-3 text-text-muted shrink-0" />
              {hazard.location}
            </p>
          </div>
        </div>

        <RiskBadge severity={hazard.severity} size="sm" showIcon={false} />
      </div>

      <p className="text-xs text-text-muted mb-3 line-clamp-2 leading-relaxed">
        {hazard.description}
      </p>

      <div className="mb-3">
        <ConfidenceBar confidence={hazard.confidence} size="sm" />
      </div>

      <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-white/5 text-text-muted">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {hazard.reported || "Recently"}
        </span>

        <div className="flex items-center gap-2">
          <StatusBadge status={hazard.status} size="sm" />
          <span className="text-accent group-hover:translate-x-0.5 transition-transform">
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
