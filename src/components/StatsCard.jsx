import React from 'react';
import { TrendingUp, AlertTriangle, ShieldCheck, Ban, Flame } from 'lucide-react';

export function StatsCard({
  title,
  value,
  trend,
  trendType = "neutral", // "up", "down", "critical", "positive"
  icon: Icon = ShieldCheck,
  accentColor = "accent",
  onClick
}) {
  const colorStyles = {
    accent: {
      border: "hover:border-accent/40",
      glow: "group-hover:shadow-[0_0_20px_rgba(108,92,231,0.2)]",
      iconBg: "bg-accent/15 text-accent border-accent/25",
      badge: "bg-accent/15 text-accent-light"
    },
    danger: {
      border: "hover:border-red-500/40",
      glow: "group-hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]",
      iconBg: "bg-red-500/15 text-red-400 border-red-500/25",
      badge: "bg-red-500/15 text-red-400"
    },
    warning: {
      border: "hover:border-amber-500/40",
      glow: "group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]",
      iconBg: "bg-amber-500/15 text-amber-400 border-amber-500/25",
      badge: "bg-amber-500/15 text-amber-400"
    },
    success: {
      border: "hover:border-emerald-500/40",
      glow: "group-hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]",
      iconBg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
      badge: "bg-emerald-500/15 text-emerald-400"
    },
    info: {
      border: "hover:border-sky-500/40",
      glow: "group-hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]",
      iconBg: "bg-sky-500/15 text-sky-400 border-sky-500/25",
      badge: "bg-sky-500/15 text-sky-400"
    }
  }[accentColor] || {
    border: "hover:border-accent/40",
    glow: "",
    iconBg: "bg-accent/15 text-accent border-accent/25",
    badge: "bg-accent/15 text-accent"
  };

  return (
    <div
      onClick={onClick}
      className={`group relative bg-background-card/90 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-border-subtle ${colorStyles.border} ${colorStyles.glow} transition-all duration-300 cursor-pointer shadow-lg`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            {title}
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-1 tracking-tight font-sans">
            {value}
          </h3>
        </div>

        <div className={`p-2.5 rounded-xl border ${colorStyles.iconBg} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {trend && (
        <div className="mt-3 flex items-center gap-1.5">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border border-white/5 ${colorStyles.badge}`}>
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
          <span className="text-[11px] text-text-muted">vs last hour</span>
        </div>
      )}
    </div>
  );
}
