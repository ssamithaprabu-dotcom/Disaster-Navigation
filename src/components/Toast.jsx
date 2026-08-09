import React from 'react';
import { CheckCircle2, AlertTriangle, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const config = {
          success: {
            border: "border-emerald-500/40 bg-emerald-950/90",
            icon: CheckCircle2,
            iconColor: "text-emerald-400",
            glow: "shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          },
          error: {
            border: "border-red-500/40 bg-red-950/90",
            icon: AlertCircle,
            iconColor: "text-red-400",
            glow: "shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          },
          warning: {
            border: "border-amber-500/40 bg-amber-950/90",
            icon: AlertTriangle,
            iconColor: "text-amber-400",
            glow: "shadow-[0_0_20px_rgba(245,158,11,0.3)]"
          },
          info: {
            border: "border-accent/40 bg-indigo-950/90",
            icon: Info,
            iconColor: "text-accent-light",
            glow: "shadow-[0_0_20px_rgba(108,92,231,0.3)]"
          }
        }[toast.type] || {
          border: "border-accent/40 bg-background-card/90",
          icon: Info,
          iconColor: "text-accent",
          glow: ""
        };

        const Icon = config.icon;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl p-3.5 border backdrop-blur-xl ${config.border} ${config.glow} shadow-2xl flex items-start gap-3 transition-all duration-300 transform translate-y-0`}
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconColor}`} />
            <div className="flex-1 min-w-0">
              <h5 className="text-xs font-bold text-text-primary mb-0.5">
                {toast.title}
              </h5>
              <p className="text-xs text-text-secondary leading-snug">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-text-muted hover:text-text-primary transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
