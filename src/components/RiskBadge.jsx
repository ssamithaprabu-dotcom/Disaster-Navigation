import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Flame } from 'lucide-react';

export function RiskBadge({ severity = "HIGH", size = "md", showIcon = true }) {
  const normalized = severity ? severity.toUpperCase() : "MEDIUM";

  const config = {
    HIGH: {
      bg: "bg-red-500/15 border-red-500/30 text-red-400",
      glow: "shadow-[0_0_12px_rgba(239,68,68,0.25)]",
      icon: AlertTriangle,
      dot: "bg-red-500"
    },
    CRITICAL: {
      bg: "bg-red-600/20 border-red-500/50 text-red-300",
      glow: "shadow-[0_0_15px_rgba(239,68,68,0.4)]",
      icon: Flame,
      dot: "bg-red-500 animate-ping"
    },
    MEDIUM: {
      bg: "bg-amber-500/15 border-amber-500/30 text-amber-400",
      glow: "shadow-[0_0_12px_rgba(245,158,11,0.2)]",
      icon: AlertCircle,
      dot: "bg-amber-500"
    },
    LOW: {
      bg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
      glow: "shadow-[0_0_12px_rgba(34,197,94,0.2)]",
      icon: CheckCircle,
      dot: "bg-emerald-500"
    }
  }[normalized] || {
    bg: "bg-slate-500/15 border-slate-500/30 text-slate-300",
    glow: "",
    icon: AlertCircle,
    dot: "bg-slate-400"
  };

  const Icon = config.icon;
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5 font-medium",
    lg: "px-3.5 py-1.5 text-sm gap-2 font-semibold"
  }[size] || "px-2.5 py-1 text-xs gap-1.5";

  return (
    <span
      className={`inline-flex items-center rounded-full border ${config.bg} ${config.glow} ${sizeClasses} transition-all duration-200`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {showIcon && <Icon className={size === "lg" ? "w-4 h-4" : "w-3.5 h-3.5"} />}
      <span>{normalized} RISK</span>
    </span>
  );
}

export function StatusBadge({ status = "BLOCKED", size = "md" }) {
  const normalized = status ? status.toUpperCase() : "UNKNOWN";

  const config = {
    BLOCKED: "bg-red-500/20 text-red-400 border-red-500/30",
    DEGRADED: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    OPEN: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    RECOMMENDED: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    UNSAFE: "bg-red-500/20 text-red-400 border-red-500/30"
  }[normalized] || "bg-slate-500/20 text-slate-400 border-slate-500/30";

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold tracking-wider uppercase border ${config}`}
    >
      {normalized}
    </span>
  );
}
