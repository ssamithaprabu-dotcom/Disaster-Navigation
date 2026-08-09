import { INITIAL_HAZARDS } from '../data/hazards';

const HAZARDS_STORAGE_KEY = 'saferoute_ai_hazards';

/**
 * Retrieve all active hazards from localStorage or defaults
 */
export function getHazards() {
  try {
    const stored = localStorage.getItem(HAZARDS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading hazards from localStorage:", err);
  }
  // Store default hazards if empty
  saveHazards(INITIAL_HAZARDS);
  return INITIAL_HAZARDS;
}

/**
 * Save hazards array to localStorage
 */
export function saveHazards(hazards) {
  try {
    localStorage.setItem(HAZARDS_STORAGE_KEY, JSON.stringify(hazards));
  } catch (err) {
    console.error("Error saving hazards to localStorage:", err);
  }
}

/**
 * Add a new user-reported or AI-detected hazard
 */
export function addHazard(newHazard) {
  const currentHazards = getHazards();
  const hazardWithId = {
    ...newHazard,
    id: newHazard.id || `hz-${Date.now()}`,
    reported: "Just now",
    timestamp: Date.now()
  };
  const updated = [hazardWithId, ...currentHazards];
  saveHazards(updated);
  return hazardWithId;
}

/**
 * Update status of an existing hazard (e.g. BLOCKED, DEGRADED, RESOLVED)
 */
export function updateHazard(id, updates) {
  const currentHazards = getHazards();
  const updated = currentHazards.map(h => {
    if (h.id === id) {
      return { ...h, ...updates };
    }
    return h;
  });
  saveHazards(updated);
  return updated;
}

/**
 * Get a specific hazard by ID
 */
export function getHazardById(id) {
  const hazards = getHazards();
  return hazards.find(h => h.id === id) || null;
}

/**
 * Reset hazards to original factory state
 */
export function resetHazards() {
  saveHazards(INITIAL_HAZARDS);
  return INITIAL_HAZARDS;
}
