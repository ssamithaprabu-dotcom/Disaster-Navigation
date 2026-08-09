export const INITIAL_HAZARDS = [
  {
    id: "hz-101",
    type: "Flood",
    icon: "Waves",
    location: "Avinashi Road / Anna Salai Corridors",
    address: "Near Gemini Flyover, Anna Salai, Chennai",
    lat: 13.0569,
    lng: 80.2425,
    confidence: 94,
    severity: "HIGH",
    status: "BLOCKED",
    source: "AI Image Analysis",
    reported: "2 min ago",
    timestamp: Date.now() - 2 * 60 * 1000,
    depth: "3.2 ft",
    affectedRadius: 450, // meters
    description: "Heavy flash flood water accumulation covering 400m of the roadway. Inundation depth exceeds 3 feet; impassable for light & medium vehicles.",
    indicators: [
      "Water accumulation > 3.0 ft",
      "Both carriageways submerged",
      "Zero vehicle accessibility",
      "Electrical infrastructure submerged"
    ],
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-102",
    type: "Road Collapse",
    icon: "AlertOctagon",
    location: "Old Mahabalipuram Road (OMR)",
    address: "Opposite Tidal Park, OMR, Taramani",
    lat: 12.9892,
    lng: 80.2471,
    confidence: 91,
    severity: "HIGH",
    status: "BLOCKED",
    source: "Civil Defense Sensor",
    reported: "14 min ago",
    timestamp: Date.now() - 14 * 60 * 1000,
    depth: "Sinkhole 4.5m",
    affectedRadius: 350,
    description: "Major structural road cave-in and sinkhole spanning 12 meters across northbound lanes following culvert collapse.",
    indicators: [
      "Subterranean cave-in confirmed",
      "Structural void depth > 4m",
      "High collapse progression risk",
      "Emergency cordon active"
    ],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-103",
    type: "Debris",
    icon: "ShieldAlert",
    location: "Mount Road / Guindy Junction",
    address: "Near Guindy Metro Station, Mount Road",
    lat: 13.0067,
    lng: 80.2023,
    confidence: 87,
    severity: "MEDIUM",
    status: "DEGRADED",
    source: "Citizen Report",
    reported: "8 min ago",
    timestamp: Date.now() - 8 * 60 * 1000,
    depth: "N/A",
    affectedRadius: 200,
    description: "Storm debris, corrugated metal roof sheets, and construction barriers blown onto the right two lanes.",
    indicators: [
      "Debris obstruction on 2 lanes",
      "Speed restriction < 15 km/h",
      "Puncture risk from sharp metal",
      "Single lane single-file crawl"
    ],
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-104",
    type: "Waterlogging",
    icon: "CloudRain",
    location: "Grand Southern Trunk (GST) Road",
    address: "Kathipara Grade Separator Ramp, GST Road",
    lat: 13.0033,
    lng: 80.1989,
    confidence: 82,
    severity: "MEDIUM",
    status: "DEGRADED",
    source: "Traffic CCTV AI Feed",
    reported: "22 min ago",
    timestamp: Date.now() - 22 * 60 * 1000,
    depth: "1.4 ft",
    affectedRadius: 250,
    description: "Severe waterlogging under the flyover interchange ramp causing bottleneck and traffic slowdown.",
    indicators: [
      "Water depth 1.4 ft",
      "Underpass drainage pump failure",
      "Heavy vehicles passing slowly",
      "Two-wheelers stranded"
    ],
    image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-105",
    type: "Fallen Tree",
    icon: "Trees",
    location: "East Coast Road (ECR)",
    address: "Near Thiruvanmiyur RTO, ECR",
    lat: 12.9774,
    lng: 80.2588,
    confidence: 76,
    severity: "MEDIUM",
    status: "DEGRADED",
    source: "Emergency Dispatch",
    reported: "31 min ago",
    timestamp: Date.now() - 31 * 60 * 1000,
    depth: "N/A",
    affectedRadius: 180,
    description: "Centuries-old banyan tree uprooted by gale force winds, blocking both south-bound lanes.",
    indicators: [
      "Massive trunk across roadway",
      "Overhead power lines entangled",
      "Chainsaw crew en route",
      "Diversion via coastal side road"
    ],
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-106",
    type: "Landslide",
    icon: "Mountain",
    location: "St. Thomas Mount Hill Road",
    address: "Mount View Ascent, St. Thomas Mount",
    lat: 13.0039,
    lng: 80.1912,
    confidence: 89,
    severity: "HIGH",
    status: "BLOCKED",
    source: "Geological Survey Drone",
    reported: "45 min ago",
    timestamp: Date.now() - 45 * 60 * 1000,
    depth: "Mud volume 80T",
    affectedRadius: 400,
    description: "Slope instability caused boulder displacement and 80 tons of mud sludge across the ascent road.",
    indicators: [
      "Active rockfall danger",
      "Saturated hillside slope",
      "Full road blockage",
      "Earthmover required"
    ],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-107",
    type: "Bridge Damage",
    icon: "Hammer",
    location: "Cooum River Causeway",
    address: "Choolaimedu Causeway Bridge, Chennai",
    lat: 13.0645,
    lng: 80.2291,
    confidence: 96,
    severity: "HIGH",
    status: "BLOCKED",
    source: "Structural Health Sensor",
    reported: "1 hr ago",
    timestamp: Date.now() - 60 * 60 * 1000,
    depth: "Pier shift 15cm",
    affectedRadius: 500,
    description: "Pier scouring and barrier failure due to raging flood currents. Immediate closure enforced by Police.",
    indicators: [
      "Bridge pillar scour alert",
      "Structural deflection detected",
      "Total vehicular ban",
      "Pontoon emergency barrier erected"
    ],
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hz-108",
    type: "Blocked Road",
    icon: "Ban",
    location: "Poonamallee High Road",
    address: "Kilpauk Junction, Poonamallee High Rd",
    lat: 13.0784,
    lng: 80.2418,
    confidence: 88,
    severity: "MEDIUM",
    status: "DEGRADED",
    source: "Police Control Room",
    reported: "1 hr 15 min ago",
    timestamp: Date.now() - 75 * 60 * 1000,
    depth: "N/A",
    affectedRadius: 220,
    description: "Emergency barrier setup and medical triage staging area occupying the primary westbound lane.",
    indicators: [
      "Triage staging active",
      "Ambulance lane maintained",
      "General traffic diverted",
      "Police marshal on duty"
    ],
    image: "https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=600&q=80"
  }
];

export const HAZARD_TYPES = [
  "Flood",
  "Debris",
  "Road Collapse",
  "Landslide",
  "Fallen Tree",
  "Bridge Damage",
  "Waterlogging",
  "Blocked Road",
  "Other"
];

export const SAMPLE_HAZARD_PRESETS = [
  {
    type: "Flood",
    severity: "HIGH",
    location: "Koyambedu Wholesale Road",
    lat: 13.0694,
    lng: 80.1948,
    description: "Market main access road flooded under 3.5ft stormwater. Several delivery trucks stalled.",
    imageName: "flooded_arterial_road.jpg",
    imageUrl: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80",
    confidence: 95
  },
  {
    type: "Landslide",
    severity: "HIGH",
    location: "Adyar Estuary Bank Cut",
    lat: 13.0112,
    lng: 80.2645,
    description: "River embankment erosion triggered roadbed slip. Asphalt cracked and dropping into water.",
    imageName: "landslide_mud_block.jpg",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
    confidence: 92
  },
  {
    type: "Fallen Tree",
    severity: "MEDIUM",
    location: "Nungambakkam High Road",
    lat: 13.0611,
    lng: 80.2433,
    description: "Heavy branches fallen across two lanes near college gate. Police directing alternating traffic.",
    imageName: "fallen_banyan_trunk.jpg",
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
    confidence: 88
  },
  {
    type: "Road Collapse",
    severity: "HIGH",
    location: "Velachery Main Road",
    lat: 12.9815,
    lng: 80.2180,
    description: "Massive sinkhole over storm drain line. Road completely impassable in both directions.",
    imageName: "sinkhole_collapse.jpg",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    confidence: 97
  }
];
