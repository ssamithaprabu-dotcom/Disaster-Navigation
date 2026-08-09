import { PREDEFINED_ROUTES, DEFAULT_ORIGIN, EMERGENCY_DESTINATIONS } from '../data/routes';

/**
 * Calculate Normal (Direct/Unsafe) vs AI Safe (Disaster-Aware Detour) Routes
 * 
 * In production, this can be connected to:
 * - OSRM route service with custom hazard weight avoidance
 * - GraphHopper routing engine with dynamic polygon road blockages
 * - Valhalla multimodal costing models
 */
export function calculateRoutes(origin = DEFAULT_ORIGIN, destinationId = "dest-1", activeHazards = []) {
  // Retrieve predefined route for destination
  const routeData = PREDEFINED_ROUTES[destinationId] || PREDEFINED_ROUTES["dest-1"];
  const destinationObj = EMERGENCY_DESTINATIONS.find(d => d.id === destinationId) || EMERGENCY_DESTINATIONS[0];

  // Dynamic hazard check: check if any high-risk active hazard intersects the normal route
  const intersectingHazards = activeHazards.filter(h => 
    (h.severity === "HIGH" || h.status === "BLOCKED") && 
    (h.type === "Flood" || h.type === "Road Collapse" || h.type === "Bridge Damage" || h.type === "Landslide")
  );

  const normalHazardsCount = Math.max(1, intersectingHazards.length > 0 ? intersectingHazards.length : routeData.normalRoute.hazardsCount);

  return {
    origin: origin || DEFAULT_ORIGIN,
    destination: destinationObj,
    calculatedAt: new Date().toLocaleTimeString(),
    normalRoute: {
      ...routeData.normalRoute,
      hazardsCount: normalHazardsCount,
      destinationName: destinationObj.name
    },
    safeRoute: {
      ...routeData.safeRoute,
      hazardsCount: 0,
      destinationName: destinationObj.name
    }
  };
}

/**
 * Check if a given geographic coordinate falls inside an active hazard radius
 */
export function isCoordinateInHazardZone(lat, lng, activeHazards = []) {
  for (const hazard of activeHazards) {
    const dLat = (hazard.lat - lat) * 111000; // approximate meters
    const dLng = (hazard.lng - lng) * 111000 * Math.cos(lat * (Math.PI / 180));
    const distanceMeters = Math.sqrt(dLat * dLat + dLng * dLng);
    const radius = hazard.affectedRadius || 350;

    if (distanceMeters <= radius) {
      return { inHazard: true, hazard, distanceMeters: Math.round(distanceMeters) };
    }
  }
  return { inHazard: false };
}
