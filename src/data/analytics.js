export const DISASTER_STATS = {
  activeHazards: 12,
  activeHazardsDelta: "+3 today",
  blockedRoads: 4,
  blockedRoadsDelta: "+1 recently",
  highRiskZones: 6,
  highRiskZonesDelta: "2 critical",
  safeRoutesAvailable: 18,
  safeRoutesDelta: "100% operational",
  floodZones: 7,
  reportsToday: 38,
  avgResponseTimeMin: "4.2 min",
  reroutedVehicles: 247,
  livesProtectedEst: "1,240+"
};

export const HAZARDS_BY_TYPE = [
  { type: "Flood", count: 7, percentage: 42, color: "#38BDF8" },
  { type: "Debris", count: 3, percentage: 18, color: "#F59E0B" },
  { type: "Road Collapse", count: 2, percentage: 12, color: "#EF4444" },
  { type: "Landslide", count: 2, percentage: 12, color: "#E11D48" },
  { type: "Waterlogging", count: 1, percentage: 8, color: "#06B6D4" },
  { type: "Bridge Damage", count: 1, percentage: 8, color: "#8B5CF6" }
];

export const RISK_DISTRIBUTION = [
  { level: "High Risk", count: 6, percentage: 50, color: "#EF4444", status: "Critical Attention" },
  { level: "Medium Risk", count: 4, percentage: 33, color: "#F59E0B", status: "Caution / Degraded" },
  { level: "Low Risk", count: 2, percentage: 17, color: "#22C55E", status: "Passable with Escort" }
];

export const HOURLY_REPORTS = [
  { time: "06:00", reports: 3, resolved: 1 },
  { time: "08:00", reports: 7, resolved: 2 },
  { time: "10:00", reports: 12, resolved: 4 },
  { time: "12:00", reports: 19, resolved: 8 },
  { time: "14:00", reports: 26, resolved: 12 },
  { time: "16:00", reports: 32, resolved: 16 },
  { time: "18:00", reports: 38, resolved: 19 }
];

export const RECENT_INTELLIGENCE_REPORTS = [
  {
    id: "rep-1",
    source: "AI Vision Stream",
    type: "Flood",
    location: "Avinashi Road / Anna Salai",
    confidence: 94,
    severity: "HIGH",
    time: "2 min ago",
    status: "BLOCKED",
    action: "Reroute Active"
  },
  {
    id: "rep-2",
    source: "Citizen Report",
    type: "Debris",
    location: "OMR Express Corridor",
    confidence: 87,
    severity: "MEDIUM",
    time: "8 min ago",
    status: "DEGRADED",
    action: "Crew Dispatched"
  },
  {
    id: "rep-3",
    source: "Government Alert",
    type: "Road Collapse",
    location: "Mount Road Guindy",
    confidence: 91,
    severity: "HIGH",
    time: "15 min ago",
    status: "BLOCKED",
    action: "Cordon Enforced"
  },
  {
    id: "rep-4",
    source: "Highway Patrol Feed",
    type: "Waterlogging",
    location: "GST Road Kathipara",
    confidence: 82,
    severity: "MEDIUM",
    time: "22 min ago",
    status: "DEGRADED",
    action: "Pump Operational"
  }
];
