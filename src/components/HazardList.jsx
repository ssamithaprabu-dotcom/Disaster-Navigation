import React, { useState } from 'react';
import { ShieldAlert, Filter, Search, ChevronDown, RefreshCw } from 'lucide-react';
import { HazardCard } from './HazardCard';

export function HazardList({ hazards = [], selectedHazard, onSelectHazard, onReroute }) {
  const [filter, setFilter] = useState("ALL"); // ALL, HIGH, MEDIUM, LOW
  const [search, setSearch] = useState("");

  const filteredHazards = hazards.filter((h) => {
    const matchesFilter = filter === "ALL" || h.severity === filter;
    const matchesSearch =
      search === "" ||
      h.type.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase()) ||
      (h.description && h.description.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const highCount = hazards.filter(h => h.severity === "HIGH").length;
  const medCount = hazards.filter(h => h.severity === "MEDIUM").length;

  return (
    <div className="flex flex-col h-full bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle overflow-hidden">
      {/* Panel Header */}
      <div className="p-4 border-b border-border-subtle bg-background-secondary/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">Active Hazards</h3>
              <p className="text-[11px] text-text-muted">Real-time disaster telemetry</p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-accent/20 text-accent-light border border-accent/30">
            {filteredHazards.length} Active
          </span>
        </div>

        {/* Search input */}
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter by road, area or hazard type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-background-primary/80 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filter === "ALL"
                ? "bg-accent text-white shadow-glow-accent"
                : "bg-background-primary/60 text-text-secondary hover:text-text-primary border border-border-subtle"
            }`}
          >
            All ({hazards.length})
          </button>
          <button
            onClick={() => setFilter("HIGH")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filter === "HIGH"
                ? "bg-red-500 text-white shadow-glow-danger"
                : "bg-background-primary/60 text-red-400/80 hover:text-red-400 border border-border-subtle"
            }`}
          >
            High ({highCount})
          </button>
          <button
            onClick={() => setFilter("MEDIUM")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              filter === "MEDIUM"
                ? "bg-amber-500 text-black font-semibold"
                : "bg-background-primary/60 text-amber-400/80 hover:text-amber-400 border border-border-subtle"
            }`}
          >
            Medium ({medCount})
          </button>
        </div>
      </div>

      {/* Hazards Scrollable List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 max-h-[580px]">
        {filteredHazards.length === 0 ? (
          <div className="text-center py-10 px-4 text-text-muted">
            <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-30 text-accent" />
            <p className="text-xs">No hazards match your filter criteria.</p>
          </div>
        ) : (
          filteredHazards.map((hazard) => (
            <HazardCard
              key={hazard.id}
              hazard={hazard}
              isSelected={selectedHazard?.id === hazard.id}
              onClick={() => onSelectHazard(hazard)}
              onReroute={onReroute}
            />
          ))
        )}
      </div>
    </div>
  );
}
