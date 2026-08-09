import React from 'react';
import { Bot, CheckCircle2, AlertTriangle, ShieldCheck, Cpu, Sparkles, Activity } from 'lucide-react';
import { RiskBadge, StatusBadge } from './RiskBadge';
import { ConfidenceBar } from './ConfidenceBar';
import { getHazardIcon } from './HazardCard';

export function AIAnalysisCard({ analysis, isScanning = false, scanStep = null, onConfirm, onReset }) {
  if (isScanning) {
    return (
      <div className="rounded-2xl border border-accent/40 bg-background-card/90 backdrop-blur-md p-6 shadow-glow-accent overflow-hidden relative">
        {/* Animated Scan Line */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent animate-scan-line top-0 opacity-70 pointer-events-none" />

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-accent/20 text-accent border border-accent/40 animate-pulse">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
              Analyzing road condition with AI Vision...
            </h3>
            <p className="text-xs text-accent-light font-mono animate-pulse">
              {scanStep?.text || "Scanning multi-spectral road telemetry..."}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-background-primary/80 rounded-full h-2.5 overflow-hidden border border-white/5 mb-5">
          <div
            className="h-full bg-gradient-to-r from-accent via-indigo-400 to-purple-400 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(108,92,231,0.6)]"
            style={{ width: `${scanStep?.progress || 35}%` }}
          />
        </div>

        {/* Scan Checklist */}
        <div className="space-y-2 text-xs font-mono bg-background-primary/60 rounded-xl p-4 border border-border-subtle">
          <div className={`flex items-center gap-2 ${(scanStep?.progress || 0) >= 25 ? 'text-emerald-400 font-semibold' : 'text-text-muted'}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span>{(scanStep?.progress || 0) >= 25 ? '✓' : '○'} Water accumulation inspection</span>
          </div>
          <div className={`flex items-center gap-2 ${(scanStep?.progress || 0) >= 50 ? 'text-emerald-400 font-semibold' : 'text-text-muted'}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span>{(scanStep?.progress || 0) >= 50 ? '✓' : '○'} Road surface obstruction & debris segmentation</span>
          </div>
          <div className={`flex items-center gap-2 ${(scanStep?.progress || 0) >= 75 ? 'text-emerald-400 font-semibold' : 'text-text-muted'}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span>{(scanStep?.progress || 0) >= 75 ? '✓' : '○'} Vehicle accessibility & clearance calculation</span>
          </div>
          <div className={`flex items-center gap-2 ${(scanStep?.progress || 0) >= 90 ? 'text-emerald-400 font-semibold' : 'text-text-muted'}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span>{(scanStep?.progress || 0) >= 90 ? '✓' : '○'} Risk classification & route impact rating</span>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  const Icon = getHazardIcon(analysis.hazardType);
  const confidencePct = Math.round(analysis.confidence * 100);

  return (
    <div className="rounded-2xl border border-border-subtle bg-background-card/90 backdrop-blur-md p-5 sm:p-6 shadow-card transition-all">
      {/* Header Result */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-border-subtle mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-accent/15 text-accent border border-accent/30">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                AI Detection Result
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <h3 className="text-lg font-bold text-text-primary flex items-center gap-2 mt-0.5">
              <Icon className="w-5 h-5 text-accent" />
              {analysis.hazardType}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <RiskBadge severity={analysis.severity} size="md" />
          <StatusBadge status={analysis.status} size="md" />
        </div>
      </div>

      {/* Confidence Gauge */}
      <div className="mb-5 bg-background-primary/50 p-3.5 rounded-xl border border-white/5">
        <ConfidenceBar confidence={confidencePct} size="lg" />
      </div>

      {/* AI Explanation Box */}
      <div className="mb-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          AI Explanation
        </h4>
        <div className="p-3.5 rounded-xl bg-background-primary/80 border border-border-subtle text-xs text-text-secondary leading-relaxed">
          {analysis.explanation}
        </div>
      </div>

      {/* Structured Indicators */}
      {analysis.indicators && analysis.indicators.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2.5 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            Detection Indicators
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {analysis.indicators.map((indicator, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="truncate">{indicator}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirm & Report Actions */}
      {onConfirm && (
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-accent via-indigo-600 to-accent text-white font-bold text-sm shadow-glow-accent hover:opacity-95 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Confirm & Report Hazard</span>
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="w-full sm:w-auto py-3 px-4 rounded-xl bg-background-primary/80 hover:bg-background-hover text-text-secondary hover:text-text-primary text-xs font-semibold border border-border-subtle transition-colors"
            >
              Re-scan Image
            </button>
          )}
        </div>
      )}
    </div>
  );
}
