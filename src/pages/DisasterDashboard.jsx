import React from 'react';
import { 
  BarChart3, Activity, PieChart, TrendingUp, 
  ShieldAlert, Waves, Ban, FileText, Download, 
  Clock, CheckCircle2, ArrowRight, Flame 
} from 'lucide-react';
import { 
  DISASTER_STATS, HAZARDS_BY_TYPE, 
  RISK_DISTRIBUTION, HOURLY_REPORTS, 
  RECENT_INTELLIGENCE_REPORTS 
} from '../data/analytics';
import { StatsCard } from '../components/StatsCard';
import { RiskBadge, StatusBadge } from '../components/RiskBadge';
import { getHazardIcon } from '../components/HazardCard';
import { useApp } from '../context/AppContext';

export function DisasterDashboard() {
  const { hazards, addToast } = useApp();

  const handleExportData = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify({ timestamp: new Date(), stats: DISASTER_STATS, hazards }, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `saferoute_disaster_intel_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      type: "success",
      title: "Intelligence Exported",
      message: "Disaster telemetry dataset exported as JSON."
    });
  };

  // High-risk zones filtered from active hazards
  const highRiskHazards = hazards.filter(h => h.severity === "HIGH" || h.severity === "CRITICAL");

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Disaster Intelligence Dashboard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent/20 text-accent-light border border-accent/30 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              Command Telemetry
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            Monitor active disaster hazards, flood depth gauges, road degradation metrics, and multi-agency response risks.
          </p>
        </div>

        <button
          onClick={handleExportData}
          className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background-card hover:bg-background-hover text-text-primary text-xs font-bold border border-border-subtle hover:border-accent/40 shadow transition-all"
        >
          <Download className="w-4 h-4 text-accent" />
          <span>Export Incident Intel (JSON)</span>
        </button>
      </div>

      {/* 4 Core Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatsCard
          title="Active Hazards"
          value={hazards.length}
          trend="+3 today"
          icon={ShieldAlert}
          accentColor="accent"
        />

        <StatsCard
          title="Flood Zones"
          value={DISASTER_STATS.floodZones}
          trend="7 corridors"
          icon={Waves}
          accentColor="info"
        />

        <StatsCard
          title="Blocked Roads"
          value={DISASTER_STATS.blockedRoads}
          trend="+1 recently"
          icon={Ban}
          accentColor="danger"
        />

        <StatsCard
          title="Reports Today"
          value={DISASTER_STATS.reportsToday}
          trend="38 verified"
          icon={FileText}
          accentColor="warning"
        />
      </div>

      {/* Charts Grid: Hazards by Type (Bar) + Risk Distribution + Hourly Trend Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Hazards by Type Breakdown (6 cols) */}
        <div className="lg:col-span-6 bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary">Hazards by Type</h3>
                <p className="text-[11px] text-text-muted">Incident distribution across categories</p>
              </div>
            </div>
            <span className="text-xs font-mono text-accent-light font-bold">Total: {DISASTER_STATS.activeHazards}</span>
          </div>

          <div className="space-y-3 pt-1">
            {HAZARDS_BY_TYPE.map((item) => (
              <div key={item.type} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-text-primary">{item.type}</span>
                  <span className="text-text-muted font-mono">{item.count} incidents ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-background-primary/80 h-2 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Distribution Breakdown (6 cols) */}
        <div className="lg:col-span-6 bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-red-500/15 text-red-400 border border-red-500/30">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary">Risk Severity Breakdown</h3>
                <p className="text-[11px] text-text-muted">Assessment for vehicular passage</p>
              </div>
            </div>
            <span className="text-xs font-bold text-red-400">High Risk Dominant</span>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1">
            {RISK_DISTRIBUTION.map((risk) => (
              <div
                key={risk.level}
                className="p-4 rounded-xl bg-background-primary/70 border border-border-subtle text-center space-y-1"
              >
                <span className="text-[11px] font-bold text-text-muted block uppercase">
                  {risk.level}
                </span>
                <span className="text-2xl font-black block" style={{ color: risk.color }}>
                  {risk.count}
                </span>
                <span className="text-[10px] text-text-secondary block">
                  {risk.percentage}% of total
                </span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-background-primary/60 border border-white/5 text-xs text-text-secondary">
            <p className="font-semibold text-text-primary mb-1">Risk Advisory:</p>
            <p className="text-[11px] leading-relaxed">
              6 of 12 active hazards are classified as <strong>HIGH RISK</strong>. General transit on low-lying causeways and arterial underpasses is suspended until flood pumping reaches minimum clearance thresholds.
            </p>
          </div>
        </div>
      </div>

      {/* Hourly Incident Reports Timeline Chart (SVG Area Chart) */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">Incident Reports Inflow Over Time</h3>
              <p className="text-[11px] text-text-muted">Hourly cumulative surge telemetry (06:00 to 18:00)</p>
            </div>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-bold">
            +38 Reports Verified
          </span>
        </div>

        {/* Custom SVG Area Chart */}
        <div className="h-48 w-full pt-4">
          <div className="h-36 flex items-end justify-between gap-2 px-2">
            {HOURLY_REPORTS.map((point, index) => {
              const heightPct = Math.round((point.reports / 40) * 100);
              const resHeightPct = Math.round((point.resolved / 40) * 100);

              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="w-full flex items-end justify-center gap-1 h-28">
                    {/* Resolved Bar */}
                    <div
                      style={{ height: `${resHeightPct}%` }}
                      className="w-2.5 sm:w-4 bg-emerald-500/40 hover:bg-emerald-500/70 rounded-t transition-all"
                      title={`${point.resolved} Resolved at ${point.time}`}
                    />
                    {/* Reports Bar */}
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-3.5 sm:w-6 bg-gradient-to-t from-accent to-purple-400 hover:from-accent-hover hover:to-indigo-300 rounded-t shadow-glow-accent transition-all group-hover:scale-105"
                      title={`${point.reports} Reports at ${point.time}`}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-text-muted group-hover:text-text-primary">
                    {point.time}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-accent" />
              <span className="text-text-secondary">Incoming Incident Reports</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-500/50" />
              <span className="text-text-secondary">Crews Dispatched / Mitigated</span>
            </div>
          </div>
        </div>
      </div>

      {/* High-Risk Zones Table (Section 39) */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/15 text-red-400 border border-red-500/30">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">High-Risk Road Zones</h3>
              <p className="text-[11px] text-text-muted">Primary corridors with active vehicular hazards</p>
            </div>
          </div>
          <span className="text-xs text-red-400 font-bold font-mono">{highRiskHazards.length} Critical Zones</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-text-muted border-b border-white/5">
                <th className="text-left py-2.5 font-semibold">Location / Road Corridor</th>
                <th className="text-left py-2.5 font-semibold">Hazard Type</th>
                <th className="text-center py-2.5 font-semibold">AI Confidence</th>
                <th className="text-center py-2.5 font-semibold">Severity</th>
                <th className="text-center py-2.5 font-semibold">Road Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {hazards.slice(0, 6).map((hazard) => (
                <tr key={hazard.id} className="hover:bg-background-hover/50 transition-colors">
                  <td className="py-3 font-semibold text-text-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    {hazard.location}
                  </td>
                  <td className="py-3 text-text-secondary">{hazard.type}</td>
                  <td className="py-3 text-center font-mono font-bold text-accent-light">{hazard.confidence}%</td>
                  <td className="py-3 text-center">
                    <RiskBadge severity={hazard.severity} size="sm" showIcon={false} />
                  </td>
                  <td className="py-3 text-center">
                    <StatusBadge status={hazard.status} size="sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-Source Live Intelligence Ingestion Stream (Section 40) */}
      <div className="bg-background-card/90 backdrop-blur-md rounded-2xl border border-border-subtle p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">Recent Intelligence Reports</h3>
              <p className="text-[11px] text-text-muted">Multi-sensor AI & citizen crowdsourced dispatch feed</p>
            </div>
          </div>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Sync Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RECENT_INTELLIGENCE_REPORTS.map((rep) => (
            <div
              key={rep.id}
              className="p-3.5 rounded-xl bg-background-primary/60 border border-border-subtle space-y-2 hover:border-accent/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent-light">
                  {rep.source}
                </span>
                <span className="text-[10px] text-text-muted font-mono">{rep.time}</span>
              </div>

              <h4 className="text-xs font-extrabold text-text-primary">
                {rep.type} — {rep.location}
              </h4>

              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-text-muted font-mono">Conf: {rep.confidence}%</span>
                <RiskBadge severity={rep.severity} size="sm" showIcon={false} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
