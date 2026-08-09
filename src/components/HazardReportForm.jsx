import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, LocateFixed, AlertTriangle, FileText, 
  Bot, Check, ShieldCheck, Sparkles, Navigation 
} from 'lucide-react';
import { HAZARD_TYPES } from '../data/hazards';
import { ImageUploader } from './ImageUploader';
import { AIAnalysisCard } from './AIAnalysisCard';
import { analyzeHazardImage } from '../services/aiService';
import { useApp } from '../context/AppContext';

export function HazardReportForm({ onLocationPickRequest }) {
  const navigate = useNavigate();
  const { addNewHazard, addToast } = useApp();

  // Form states
  const [locationName, setLocationName] = useState("Avinashi Road / Anna Salai Corridors");
  const [lat, setLat] = useState(13.0569);
  const [lng, setLng] = useState(80.2425);
  const [hazardType, setHazardType] = useState("Flood");
  const [severity, setSeverity] = useState("HIGH");
  const [description, setDescription] = useState("Heavy flood water accumulation covering 400m of the roadway. Inundation depth exceeds 3 feet; impassable for light & medium vehicles.");
  const [image, setImage] = useState({
    file: null,
    previewUrl: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80",
    name: "flooded_arterial_road.jpg",
    size: "420 KB"
  });

  // AI Analysis state
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Handle current location button
  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(parseFloat(pos.coords.latitude.toFixed(4)));
          setLng(parseFloat(pos.coords.longitude.toFixed(4)));
          setLocationName("Current GPS Coordinates");
          addToast({
            type: "info",
            title: "GPS Acquired",
            message: `Locked onto coordinates: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
          });
        },
        () => {
          // Fallback to default Chennai location
          setLat(13.0418);
          setLng(80.2341);
          setLocationName("T. Nagar Hub (Current Sector)");
          addToast({
            type: "info",
            title: "Location Locked",
            message: "Using Chennai Central Emergency Command coordinates."
          });
        }
      );
    } else {
      setLat(13.0418);
      setLng(80.2341);
      setLocationName("T. Nagar Hub (Current Sector)");
    }
  };

  // Handle preset sample selection
  const handleSelectPreset = (preset) => {
    setHazardType(preset.type);
    setSeverity(preset.severity);
    setLocationName(preset.location);
    setLat(preset.lat);
    setLng(preset.lng);
    setDescription(preset.description);
    setAnalysisResult(null);
  };

  // Trigger AI Analysis
  const handleRunAIAnalysis = async () => {
    setIsScanning(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeHazardImage(
        image?.previewUrl || hazardType,
        hazardType,
        (step) => setScanStep(step)
      );
      setAnalysisResult(result);
      setSeverity(result.severity);
      addToast({
        type: "success",
        title: "AI Analysis Complete",
        message: `${result.hazardType} verified with ${Math.round(result.confidence * 100)}% confidence score.`
      });
    } catch (err) {
      addToast({
        type: "error",
        title: "Analysis Error",
        message: "Unable to complete AI vision scan. Please try another image."
      });
    } finally {
      setIsScanning(false);
      setScanStep(null);
    }
  };

  // Confirm and save hazard to global state
  const handleConfirmReport = () => {
    const newHazard = {
      type: hazardType,
      location: locationName || "Reported Disaster Point",
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      severity: severity,
      confidence: analysisResult ? Math.round(analysisResult.confidence * 100) : 94,
      status: severity === "HIGH" ? "BLOCKED" : "DEGRADED",
      source: analysisResult ? "AI Image Analysis" : "Citizen Incident Report",
      description: description || "Road hazard reported by operator.",
      image: image?.previewUrl || "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80",
      affectedRadius: severity === "HIGH" ? 450 : 250
    };

    addNewHazard(newHazard);
    navigate('/dashboard');
  };

  return (
    <div className="space-y-6">
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 sm:p-7 shadow-card">
        {/* Form Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-text-primary">Incident Report Information</h2>
          <p className="text-xs text-text-secondary mt-1">
            Fill in the road hazard parameters below or upload an image for automated AI detection.
          </p>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Location Picker */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                Hazard Location
              </label>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-accent/15 text-accent hover:bg-accent/25 transition-colors border border-accent/20"
              >
                <LocateFixed className="w-3.5 h-3.5" />
                Use Current Location
              </button>
            </div>

            <div className="space-y-2.5">
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Avinashi Road, Anna Salai near Gemini Flyover"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background-primary/80 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-text-muted block mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={lat}
                    onChange={(e) => setLat(parseFloat(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-background-primary/80 border border-border-subtle text-text-primary focus:outline-none focus:border-accent"
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-text-muted block mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={lng}
                    onChange={(e) => setLng(parseFloat(e.target.value))}
                    className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-background-primary/80 border border-border-subtle text-text-primary focus:outline-none focus:border-accent"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Hazard Type & Severity Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Hazard Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary block mb-2">
                Hazard Type
              </label>
              <select
                value={hazardType}
                onChange={(e) => setHazardType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background-primary/80 border border-border-subtle text-text-primary focus:outline-none focus:border-accent"
              >
                {HAZARD_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-background-card text-text-primary">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Severity Level Selector */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-text-secondary block mb-2">
                Assessed Severity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { level: "LOW", color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" },
                  { level: "MEDIUM", color: "border-amber-500/40 bg-amber-500/10 text-amber-400" },
                  { level: "HIGH", color: "border-red-500/40 bg-red-500/10 text-red-400" }
                ].map(({ level, color }) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSeverity(level)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      severity === level
                        ? `${color} ring-2 ring-accent shadow-lg`
                        : "border-border-subtle bg-background-primary/60 text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Image Upload Area */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-text-secondary block mb-2">
              Road Condition Image
            </label>
            <ImageUploader
              image={image}
              onImageChange={setImage}
              onSelectPreset={handleSelectPreset}
            />
          </div>

          {/* Description Textarea */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-text-secondary block mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-accent" />
              Observed Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what you observed (e.g. Road is completely flooded and vehicles cannot pass through)..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background-primary/80 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          {/* AI Analysis Action Trigger */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleRunAIAnalysis}
              disabled={isScanning}
              className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-accent via-indigo-600 to-accent text-white font-bold text-sm shadow-glow-accent hover:opacity-95 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              <Bot className="w-5 h-5 animate-bounce" />
              <span>🤖 Analyze with AI</span>
            </button>
          </div>
        </form>
      </div>

      {/* AI Analysis Result Card / Scanning Pipeline */}
      {(isScanning || analysisResult) && (
        <AIAnalysisCard
          analysis={analysisResult}
          isScanning={isScanning}
          scanStep={scanStep}
          onConfirm={handleConfirmReport}
          onReset={() => setAnalysisResult(null)}
        />
      )}
    </div>
  );
}
