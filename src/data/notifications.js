export const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "New Flood Detected",
    location: "Avinashi Road / Anna Salai",
    severity: "HIGH",
    time: "2 min ago",
    timestamp: Date.now() - 2 * 60 * 1000,
    unread: true,
    type: "hazard",
    hazardId: "hz-101",
    message: "AI vision verified 3.2 ft flood water accumulation. Road marked BLOCKED."
  },
  {
    id: "notif-2",
    title: "Debris Obstruction Reported",
    location: "Mount Road / Guindy Junction",
    severity: "MEDIUM",
    time: "8 min ago",
    timestamp: Date.now() - 8 * 60 * 1000,
    unread: true,
    type: "hazard",
    hazardId: "hz-103",
    message: "Storm debris and fallen metal sheets covering right 2 lanes. Speed limit reduced."
  },
  {
    id: "notif-3",
    title: "Safe Route Recalculated",
    location: "Hospital Corridor RGGGH",
    severity: "INFO",
    time: "12 min ago",
    timestamp: Date.now() - 12 * 60 * 1000,
    unread: false,
    type: "route",
    message: "Emergency route diverted via Chetpet elevated bypass to avoid Anna Salai flood zone."
  },
  {
    id: "notif-4",
    title: "Sinkhole / Road Collapse Verified",
    location: "OMR opposite Tidal Park",
    severity: "HIGH",
    time: "15 min ago",
    timestamp: Date.now() - 15 * 60 * 1000,
    unread: false,
    type: "hazard",
    hazardId: "hz-102",
    message: "Civil defense sensors confirmed 4.5m sinkhole across northbound lanes."
  }
];
