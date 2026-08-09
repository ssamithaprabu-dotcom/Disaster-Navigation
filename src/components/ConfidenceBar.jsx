import React from 'react';
import { Cpu } from 'lucide-react';

export function ConfidenceBar({ confidence = 94, label = "AI Confidence", showIcon = true, size = "md" }) {
  // Normalize value to percentage
  const numValue = typeof confidence === "number" ? (confidence > 1 ? confidence : Math.round(confidence * 100)) : 94;

  const getColorClass = (val) => {
    if (val >= 90) return "from-purple-500 via-indigo-500 to-accent";
    if (val >= 75) return "from-blue-500 to-indigo-500";
    if (val >= 60) return "from-amber-500 to-orange-500";
    return "from-red-500 to-orange-500";
  };

  const getTextColor = (val) => {
    if (val >= 90) return "text-purple-300";
    if (val >= 75) return "text-blue-300";
    return "text-amber-300";
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs mb-1.5">
        <div className="flex items-center gap-1.5 text-text-secondary font-medium">
          {showIcon && <Cpu className="w-3.5 h-3.5 text-accent" />}
          <span>{label}</span>
        </div>
        <span className={`font-mono font-bold ${getTextColor(numValue)}`}>
          {numValue}%
        </span>
      </div>
      <div className={`w-full bg-background-primary/80 rounded-full overflow-hidden border border-white/5 ${size === "lg" ? "h-3" : "h-2"}`}>
        <div
          className={`h-full bg-gradient-to-r ${getColorClass(numValue)} rounded-full transition-all duration-700 ease-out shadow-[0_0_12px_rgba(108,92,231,0.5)]`}
          style={{ width: `${numValue}%` }}
        />
      </div>
    </div>
  );
}
