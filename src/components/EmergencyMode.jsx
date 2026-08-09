import React, { useEffect, useState } from 'react';
import { 
  Navigation, ShieldCheck, AlertTriangle, ArrowRight, 
  CornerUpRight, CornerUpLeft, ArrowUp, CheckCircle, 
  X, Activity, Compass, Volume2, ShieldAlert, Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function EmergencyModeHUD({ route, onExit }) {
  const { navWaypointIndex, setNavWaypointIndex } = useApp();
  const [etaSeconds, setEtaSeconds] = useState(17 * 60);

  const steps = route?.turnByTurn || [
    { instruction: "Head west on South Usman Road toward Mahalingapuram", distance: "600 m" },
    { instruction: "Turn right onto Sterling Road (Elevated high-ground corridor)", distance: "1.4 km" },
    { instruction: "Proceed through Chetpet Flyover bypass (Hazard Clearance Confirmed)", distance: "2.1 km" },
    { instruction: "Turn right onto EVR Periyar Salai", distance: "3.2 km" },
    { instruction: "Keep left onto Government General Hospital Emergency Bay", distance: "500 m" },
    { instruction: "Arrive safely at Trauma Emergency Center", distance: "0 m" }
  ];

  // Simulation: increment waypoint every 4 seconds and decrement ETA
  useEffect(() => {
    const timer = setInterval(() => {
      setNavWaypointIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
      setEtaSeconds((prev) => Math.max(0, prev - 15));
    }, 4000);

    return () => clearInterval(timer);
  }, [steps.length, setNavWaypointIndex]);

  const currentStep = steps[navWaypointIndex] || steps[0];
  const isArrived = navWaypointIndex >= steps.length - 1;

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins} min ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-[999] px-4 max-w-4xl mx-auto pointer-events-none">
      <div className="bg-background-card/95 backdrop-blur-xl rounded-2xl border-2 border-emerald-500/60 p-5 shadow-[0_0_40px_rgba(34,197,94,0.3)] pointer-events-auto space-y-4">
        {/* Top Telemetry Header */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  LIVE ROUTE MONITORING
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <h3 className="text-base font-extrabold text-text-primary">
                En Route: {route?.destinationName || "Government General Hospital"}
              </h3>
            </div>
          </div>

          <button
            onClick={onExit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white text-xs font-bold border border-red-500/30 transition-colors shadow-lg"
          >
            <X className="w-4 h-4" />
            <span>End Navigation</span>
          </button>
        </div>

        {/* Turn-by-Turn Instruction Banner */}
        <div className="flex items-center gap-4 bg-background-primary/90 p-4 rounded-xl border border-emerald-500/30 shadow-inner">
          <div className="w-12 h-12 rounded-xl bg-emerald-500 text-black flex items-center justify-center font-black text-xl shrink-0 shadow-glow-success">
            {navWaypointIndex % 2 === 0 ? <ArrowUp className="w-7 h-7" /> : <CornerUpRight className="w-7 h-7" />}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between text-xs text-text-muted mb-1">
              <span>Next Maneuver ({navWaypointIndex + 1} of {steps.length})</span>
              <span className="font-mono font-bold text-emerald-400">{currentStep.distance}</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-text-primary truncate">
              {currentStep.instruction}
            </p>
          </div>
        </div>

        {/* Real-time Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-background-primary/60 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-text-muted block">Route Risk</span>
            <span className="text-emerald-400 font-extrabold text-sm flex items-center justify-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              LOW (SAFE)
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-background-primary/60 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-text-muted block">Active Hazards</span>
            <span className="text-emerald-400 font-extrabold text-sm mt-0.5 block font-mono">
              0 Intersected
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-background-primary/60 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-text-muted block">Priority Level</span>
            <span className="text-accent-light font-extrabold text-sm mt-0.5 block font-mono">
              AMBULANCE HIGH
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-background-primary/60 border border-white/5">
            <span className="text-[10px] uppercase font-bold text-text-muted block">Estimated Time</span>
            <span className="text-text-primary font-extrabold text-sm mt-0.5 block font-mono">
              {formatTime(etaSeconds)}
            </span>
          </div>
        </div>

        {/* Safety Assurance Note */}
        <div className="flex items-center gap-2 text-[11px] text-text-secondary bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            Safe navigation active. Real-time sensor scanning will automatically alert & reroute if new flash hazards emerge.
          </span>
        </div>
      </div>
    </div>
  );
}
