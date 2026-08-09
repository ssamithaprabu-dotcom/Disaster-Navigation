import React, { useState } from 'react';
import { 
  Bot, Sparkles, Image as ImageIcon, Scan, 
  CheckCircle2, AlertTriangle, ShieldCheck, Activity, 
  Cpu, Clock, Layers, ArrowRight 
} from 'lucide-react';
import { RiskBadge, StatusBadge } from '../components/RiskBadge';
import { ConfidenceBar } from '../components/ConfidenceBar';
import { getHazardIcon } from '../components/HazardCard';
import { AI_HAZARD_PROFILES, analyzeHazardImage } from '../services/aiService';
import { useApp } from '../context/AppContext';

const PRESET_INSPECTIONS = [
  {
    type: "Flood",
    title: "Flooded Highway Corridor",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
    description: "Deep flash flood water accumulation over Anna Salai arterial route."
  },
  {
    type: "Road Collapse",
    title: "Culvert Cave-in & Sinkhole",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    description: "Structural roadbed failure opposite OMR IT corridor."
  },
  {
    type: "Debris",
    title: "Storm Structural Debris",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
    description: "Scattered corrugated metal and barriers on Guindy junction."
  },
  {
    type: "Fallen Tree",
    title: "Uprooted Banyan Obstruction",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
    description: "High-voltage line entanglement and full lane blockage on ECR."
  },
  {
    type: "Clear",
    title: "Cleared Emergency Arterial",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
    description: "Elevated bypass road completely open and dry."
  }
];

const RECENT_ANALYSES = [
  { type: "Flood", confidence: 94, severity: "HIGH", status: "BLOCKED", time: "2 min ago", road: "Avinashi Road / Anna Salai" },
  { type: "Debris", confidence: 87, severity: "MEDIUM", status: "DEGRADED", time: "8 min ago", road: "OMR Express Way" },
  { type: "Road Collapse", confidence: 91, severity: "HIGH", status: "BLOCKED", time: "15 min ago", road: "Mount Road Junction" },
  { type: "Clear Road", confidence: 96, severity: "LOW", status: "OPEN", time: "20 min ago", road: "Chetpet Elevated Bypass" }
];

export function AIAnalysis() {
  const { addToast } = useApp();
  const [selectedSample, setSelectedSample] = useState(PRESET_INSPECTIONS[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(null);
  const [currentResult, setCurrentResult] = useState(AI_HAZARD_PROFILES.Flood);

  const handleRunScan = async (sample) => {
    setSelectedSample(sample);
    setIsScanning(true);

    try {
      const result = await analyzeHazardImage(
        sample.image,
        sample.type,
        (step) => setScanStep(step)
      );
      setCurrentResult(result);
      addToast({
        type: "success",
        title: "AI Vision Scan Finished",
        message: `Detected ${result.hazardType} with ${Math.round(result.confidence * 100)}% confidence.`
      });
    } catch (err) {
      addToast({
        type: "error",
        title: "Scan Error",
        message: "Failed to process computer vision tensor."
      });
    } finally {
      setIsScanning(false);
      setScanStep(null);
    }
  };

  const Icon = getHazardIcon(currentResult.hazardType);
  const confidencePct = Math.round(currentResult.confidence * 100);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              AI Hazard Detection
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent/20 text-accent-light border border-accent/30 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              Vision AI Engine v4.2
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Computer vision deep learning analysis for real-time disaster road damage segmentation & risk estimation.
          </p>
        </div>
      </div>

      {/* Preset Test Gallery Selector */}
      <div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">
          <Scan className="w-4 h-4 text-accent" />
          <span>Select an image from test dataset to run AI inference:</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PRESET_INSPECTIONS.map((preset) => {
            const isSelected = selectedSample.title === preset.title;

            return (
              <button
                key={preset.type}
                onClick={() => handleRunScan(preset)}
                disabled={isScanning}
                className={`group rounded-xl p-2.5 border text-left transition-all ${
                  isSelected
                    ? "border-accent bg-accent/15 shadow-glow-accent ring-1 ring-accent"
                    : "border-border-subtle bg-background-card hover:border-accent/40 hover:bg-background-hover"
                }`}
              >
                <div className="relative h-24 rounded-lg overflow-hidden mb-2">
                  <img
                    src={preset.image}
                    alt={preset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 text-[10px] font-bold text-white px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm">
                    {preset.type}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-text-primary truncate">{preset.title}</h4>
                <p className="text-[10px] text-text-muted truncate mt-0.5">Click to Run Scan</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Inspection Workbench (Dual Panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Image Preview & Vision HUD (6 cols) */}
        <div className="lg:col-span-6 bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-bold text-text-primary">Optical Sensor Ingestion</h3>
            </div>
            <span className="text-[11px] font-mono text-text-muted">1920x1080 • RGB 3-Channel</span>
          </div>

          {/* Visual Image with Scanning Reticle */}
          <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden border border-border-subtle bg-black group">
            <img
              src={selectedSample.image}
              alt={selectedSample.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

            {/* Bounding Box HUD Overlays */}
            <div className="absolute inset-8 border border-accent/60 rounded-lg pointer-events-none flex flex-col justify-between p-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono font-bold bg-accent/80 text-white px-2 py-0.5 rounded shadow">
                  DETECTION_ZONE_ALPHA
                </span>
                <span className="text-[10px] font-mono text-accent-light bg-black/60 px-1.5 py-0.5 rounded">
                  FPS: 30.0
                </span>
              </div>

              <div className="flex justify-between items-end">
                <span className="text-[10px] font-mono text-text-secondary bg-black/60 px-1.5 py-0.5 rounded">
                  LAT: 13.0569° N
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-black/60 px-1.5 py-0.5 rounded font-bold">
                  PASS_FAIL: {currentResult.severity === "LOW" ? "SAFE" : "ALERT"}
                </span>
              </div>
            </div>

            {/* Scanning Laser Line */}
            {isScanning && (
              <div className="absolute inset-x-0 h-1.5 bg-accent shadow-[0_0_20px_#6C5CE7] animate-scan-line top-0" />
            )}
          </div>

          <div className="p-3 rounded-xl bg-background-primary/70 border border-white/5 text-xs text-text-secondary">
            <p className="font-semibold text-text-primary mb-0.5">{selectedSample.title}</p>
            <p className="text-[11px] text-text-muted">{selectedSample.description}</p>
          </div>
        </div>

        {/* Right: AI Detection Result & Explanation (6 cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-6 shadow-card space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-accent/15 text-accent border border-accent/30">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-light">
                    AI Detection Result
                  </span>
                  <h3 className="text-xl font-extrabold text-text-primary flex items-center gap-2 mt-0.5">
                    <Icon className="w-5 h-5 text-accent" />
                    {currentResult.hazardType}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <RiskBadge severity={currentResult.severity} size="md" />
                <StatusBadge status={currentResult.status} size="md" />
              </div>
            </div>

            {/* Confidence Bar */}
            <div className="bg-background-primary/60 p-4 rounded-xl border border-white/5">
              <ConfidenceBar confidence={confidencePct} label="Model Prediction Confidence" size="lg" />
            </div>

            {/* AI Explanation */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                AI Explanation
              </h4>
              <div className="p-4 rounded-xl bg-background-primary/80 border border-border-subtle text-xs text-text-secondary leading-relaxed">
                {currentResult.explanation}
              </div>
            </div>

            {/* Structured Detection Indicators */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                Detection Indicators
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {currentResult.indicators.map((ind, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate">{ind}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent AI Analyses History Feed */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent" />
            <h3 className="text-sm font-bold text-text-primary">Recent AI Image Analyses</h3>
          </div>
          <span className="text-xs text-text-muted font-mono">Automated Ingestion Feed</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RECENT_ANALYSES.map((item, idx) => {
            const ItemIcon = getHazardIcon(item.type);

            return (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-background-primary/60 border border-border-subtle hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <ItemIcon className="w-4 h-4 text-accent" />
                    <h4 className="text-xs font-bold text-text-primary">{item.type}</h4>
                  </div>
                  <RiskBadge severity={item.severity} size="sm" showIcon={false} />
                </div>

                <div className="space-y-1 text-[11px] text-text-muted mb-2 font-mono">
                  <div className="flex justify-between">
                    <span>Confidence:</span>
                    <span className="text-accent-light font-bold">{item.confidence}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="text-text-secondary truncate max-w-[130px]">{item.road}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-text-muted pt-2 border-t border-white/5">
                  <span>{item.time}</span>
                  <StatusBadge status={item.status} size="sm" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
