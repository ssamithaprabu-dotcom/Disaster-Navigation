export const EMERGENCY_DESTINATIONS = [
  {
    id: "dest-1",
    name: "Government General Hospital (RGGGH)",
    type: "Level 1 Trauma Center",
    address: "EVR Periyar Salai, Park Town, Chennai",
    lat: 13.0805,
    lng: 80.2785,
    icon: "Hospital",
    status: "READY",
    bedsAvailable: 24,
    icuAvailable: 6
  },
  {
    id: "dest-2",
    name: "Apollo Emergency Command Center",
    type: "Emergency Cardiac & Trauma",
    address: "Greams Road, Thousand Lights, Chennai",
    lat: 13.0607,
    lng: 80.2520,
    icon: "HeartPulse",
    status: "READY",
    bedsAvailable: 12,
    icuAvailable: 3
  },
  {
    id: "dest-3",
    name: "Central Fire & Disaster Rescue HQ",
    type: "Hazmat & Boat Rescue Base",
    address: "Ritherdon Road, Vepery, Chennai",
    lat: 13.0833,
    lng: 80.2611,
    icon: "Flame",
    status: "STANDBY",
    boatsAvailable: 8,
    teamsAvailable: 5
  },
  {
    id: "dest-4",
    name: "Greater Chennai Police Commissionerate",
    type: "Emergency Ops & Incident Command",
    address: "Vepery High Road, Chennai",
    lat: 13.0760,
    lng: 80.2600,
    icon: "Shield",
    status: "ACTIVE",
    unitsActive: 42,
    escortAvailable: true
  }
];

export const DEFAULT_ORIGIN = {
  name: "Current Location (T. Nagar Command Hub)",
  address: "Usman Road / Panagal Park, T. Nagar, Chennai",
  lat: 13.0418,
  lng: 80.2341
};

// Route Coordinates (lat, lng pairs)
export const PREDEFINED_ROUTES = {
  // Destination: Government General Hospital (from T. Nagar)
  "dest-1": {
    normalRoute: {
      eta: "12 min",
      distance: "7.4 km",
      risk: "HIGH",
      status: "UNSAFE",
      hazardsCount: 2,
      warningText: "Critical Flooded Zone detected on Anna Salai corridor (1.2 km ahead). Road is completely blocked with 3.2ft water.",
      avoidanceScore: "14%",
      color: "#EF4444",
      dashArray: "6, 6",
      elevationGain: "+8 m",
      criticalHazardId: "hz-101",
      coordinates: [
        [13.0418, 80.2341], // Origin: T. Nagar
        [13.0460, 80.2370],
        [13.0515, 80.2405],
        [13.0569, 80.2425], // HAZARD INTERSECTION (Flood on Anna Salai)
        [13.0610, 80.2470],
        [13.0675, 80.2540],
        [13.0730, 80.2630],
        [13.0770, 80.2710],
        [13.0805, 80.2785]  // Destination: Govt Hospital
      ],
      turnByTurn: [
        { instruction: "Head north on Usman Road toward Panagal Park", distance: "450 m" },
        { instruction: "Turn right onto Anna Salai toward Gemini Flyover", distance: "1.1 km" },
        { instruction: "DANGER: Impassable flood waters detected ahead at Gemini Flyover (3.2 ft)", distance: "0 m", isHazard: true },
        { instruction: "Continue on Anna Salai (UNRECOMMENDED)", distance: "3.4 km" },
        { instruction: "Arrive at Government General Hospital", distance: "0 m" }
      ]
    },
    safeRoute: {
      eta: "17 min",
      distance: "8.8 km",
      risk: "LOW",
      status: "RECOMMENDED",
      hazardsCount: 0,
      confidenceScore: "98.4%",
      advantageText: "Safe Route bypasses Anna Salai flood zone & Cooum bridge damage via elevated Chetpet arterial bypass.",
      color: "#22C55E",
      secondaryColor: "#6C5CE7",
      elevationGain: "+14 m (High Ground)",
      coordinates: [
        [13.0418, 80.2341], // Origin: T. Nagar
        [13.0435, 80.2280], // Bypass west to Mahalingapuram
        [13.0490, 80.2240], // Sterling Road corridor
        [13.0555, 80.2215], // Chetpet High Road (elevated)
        [13.0620, 80.2245], // Harrington Road bypass
        [13.0705, 80.2350], // Kilpauk arterial bridge (cleared)
        [13.0750, 80.2480], // EVR Periyar Salai (West)
        [13.0785, 80.2650], // Central station corridor
        [13.0805, 80.2785]  // Destination: Govt Hospital
      ],
      turnByTurn: [
        { instruction: "Head west on South Usman Road toward Mahalingapuram", distance: "600 m" },
        { instruction: "Turn right onto Sterling Road (Elevated high-ground corridor)", distance: "1.4 km" },
        { instruction: "Proceed through Chetpet Flyover bypass (Hazard Clearance Confirmed)", distance: "2.1 km" },
        { instruction: "Turn right onto EVR Periyar Salai", distance: "3.2 km" },
        { instruction: "Keep left onto Government General Hospital Emergency Bay", distance: "500 m" },
        { instruction: "Arrive safely at Trauma Emergency Center", distance: "0 m" }
      ]
    }
  },

  // Destination: Apollo Emergency Center (from T. Nagar)
  "dest-2": {
    normalRoute: {
      eta: "9 min",
      distance: "4.8 km",
      risk: "HIGH",
      status: "UNSAFE",
      hazardsCount: 1,
      warningText: "Route crosses directly into Anna Salai flood blockage at Thousand Lights approach.",
      avoidanceScore: "22%",
      color: "#EF4444",
      dashArray: "6, 6",
      criticalHazardId: "hz-101",
      coordinates: [
        [13.0418, 80.2341],
        [13.0480, 80.2390],
        [13.0569, 80.2425], // Hazard
        [13.0607, 80.2520]
      ],
      turnByTurn: [
        { instruction: "Head north-east on Anna Salai", distance: "1.2 km" },
        { instruction: "WARNING: High flood water accumulation ahead", distance: "0 m", isHazard: true },
        { instruction: "Continue to Greams Road", distance: "1.8 km" }
      ]
    },
    safeRoute: {
      eta: "13 min",
      distance: "5.6 km",
      risk: "LOW",
      status: "RECOMMENDED",
      hazardsCount: 0,
      confidenceScore: "96.5%",
      advantageText: "Safe Route diverts via Cathedral Road and Music Academy corridor to approach Greams Road from south.",
      color: "#22C55E",
      coordinates: [
        [13.0418, 80.2341],
        [13.0380, 80.2420],
        [13.0430, 80.2520],
        [13.0520, 80.2570],
        [13.0607, 80.2520]
      ],
      turnByTurn: [
        { instruction: "Head east on Eldams Road toward TTK Road", distance: "1.2 km" },
        { instruction: "Turn left onto Cathedral Road", distance: "1.8 km" },
        { instruction: "Turn right into Greams Road Emergency entrance", distance: "800 m" }
      ]
    }
  },

  // Destination: Central Fire & Rescue HQ
  "dest-3": {
    normalRoute: {
      eta: "15 min",
      distance: "8.2 km",
      risk: "HIGH",
      status: "UNSAFE",
      hazardsCount: 2,
      warningText: "Route blocked by Cooum River Causeway bridge damage and Anna Salai flooding.",
      avoidanceScore: "18%",
      color: "#EF4444",
      dashArray: "6, 6",
      criticalHazardId: "hz-107",
      coordinates: [
        [13.0418, 80.2341],
        [13.0530, 80.2380],
        [13.0645, 80.2291], // Hazard: Bridge damage
        [13.0750, 80.2500],
        [13.0833, 80.2611]
      ],
      turnByTurn: [
        { instruction: "Head north toward Choolaimedu Causeway", distance: "2.5 km" },
        { instruction: "CRITICAL: Causeway pier scouring & structural risk", distance: "0 m", isHazard: true },
        { instruction: "Continue to Vepery", distance: "3.2 km" }
      ]
    },
    safeRoute: {
      eta: "19 min",
      distance: "9.6 km",
      risk: "LOW",
      status: "RECOMMENDED",
      hazardsCount: 0,
      confidenceScore: "97.8%",
      advantageText: "Safe Route utilizes North Chennai elevated expressway bypass with active escort corridor.",
      color: "#22C55E",
      coordinates: [
        [13.0418, 80.2341],
        [13.0470, 80.2190],
        [13.0580, 80.2150],
        [13.0720, 80.2250],
        [13.0810, 80.2450],
        [13.0833, 80.2611]
      ],
      turnByTurn: [
        { instruction: "Head northwest on Kodambakkam High Road", distance: "2.1 km" },
        { instruction: "Cross elevated railway overbridge (Clearance verified)", distance: "3.5 km" },
        { instruction: "Turn right onto Ritherdon Road to Central Rescue Station", distance: "1.4 km" }
      ]
    }
  },

  // Destination: Chennai Police Commissionerate
  "dest-4": {
    normalRoute: {
      eta: "13 min",
      distance: "7.1 km",
      risk: "HIGH",
      status: "UNSAFE",
      hazardsCount: 1,
      warningText: "Route traverses through Gemini Flyover high water zone.",
      avoidanceScore: "25%",
      color: "#EF4444",
      dashArray: "6, 6",
      criticalHazardId: "hz-101",
      coordinates: [
        [13.0418, 80.2341],
        [13.0500, 80.2380],
        [13.0569, 80.2425],
        [13.0680, 80.2520],
        [13.0760, 80.2600]
      ],
      turnByTurn: [
        { instruction: "Head north on Anna Salai toward Gemini", distance: "1.8 km" },
        { instruction: "HAZARD: 3.2ft flood waters across all lanes", distance: "0 m", isHazard: true },
        { instruction: "Continue north to Vepery", distance: "2.4 km" }
      ]
    },
    safeRoute: {
      eta: "16 min",
      distance: "8.3 km",
      risk: "LOW",
      status: "RECOMMENDED",
      hazardsCount: 0,
      confidenceScore: "99.1%",
      advantageText: "Safe Route bypasses through elevated Sterling Road & Chetpet corridor.",
      color: "#22C55E",
      coordinates: [
        [13.0418, 80.2341],
        [13.0460, 80.2260],
        [13.0560, 80.2220],
        [13.0680, 80.2320],
        [13.0740, 80.2480],
        [13.0760, 80.2600]
      ],
      turnByTurn: [
        { instruction: "Head north via Mahalingapuram main road", distance: "1.5 km" },
        { instruction: "Continue onto Harrington Road flyover", distance: "2.8 km" },
        { instruction: "Turn right onto Police Commissionerate Access Bay", distance: "900 m" }
      ]
    }
  }
};
