import React, { createContext, useContext, useState, useEffect } from 'react';
import { getHazards, addHazard as saveHazardService, resetHazards, updateHazard as updateHazardService } from '../services/hazardService';
import { calculateRoutes } from '../services/routingService';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { DEFAULT_ORIGIN, EMERGENCY_DESTINATIONS } from '../data/routes';

const AppContext = createContext();

const SETTINGS_STORAGE_KEY = 'saferoute_ai_settings';
const NOTIFS_STORAGE_KEY = 'saferoute_ai_notifications';

const DEFAULT_SETTINGS = {
  notifications: true,
  locationServices: true,
  emergencyAlerts: true,
  autoRerouting: true,
  soundAlerts: true,
  navigationMode: 'responder', // 'responder' | 'citizen'
  mapTheme: 'dark', // 'dark' | 'satellite'
};

export function AppProvider({ children }) {
  // Hazards state
  const [hazards, setHazards] = useState(() => getHazards());
  const [selectedHazard, setSelectedHazard] = useState(null);

  // Settings state
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Notifications state
  const [notifications, setNotifications] = useState(() => {
    try {
      const stored = localStorage.getItem(NOTIFS_STORAGE_KEY);
      return stored ? JSON.parse(stored) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  // Toasts state
  const [toasts, setToasts] = useState([]);

  // Active Routing state
  const [currentRoute, setCurrentRoute] = useState(() => calculateRoutes(DEFAULT_ORIGIN, "dest-1", hazards));
  const [selectedDestinationId, setSelectedDestinationId] = useState("dest-1");
  const [isNavigating, setIsNavigating] = useState(false);
  const [navWaypointIndex, setNavWaypointIndex] = useState(0);

  // Filter & Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [hazardFilter, setHazardFilter] = useState("ALL"); // ALL, HIGH, MEDIUM, LOW

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch (err) {
      console.error(err);
    }
  }, [settings]);

  // Persist notifications
  useEffect(() => {
    try {
      localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifications));
    } catch (err) {
      console.error(err);
    }
  }, [notifications]);

  // Toast dispatcher
  const addToast = ({ type = "success", title, message, duration = 4500 }) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { id, type, title, message, duration };
    setToasts((prev) => [newToast, ...prev]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add Hazard Handler (Called after AI analysis & confirmation)
  const addNewHazard = (hazardInput) => {
    const saved = saveHazardService(hazardInput);
    setHazards((prev) => [saved, ...prev]);

    // Create a new notification
    const newNotif = {
      id: `notif-${Date.now()}`,
      title: `New ${saved.type} Detected`,
      location: saved.location || "Reported Location",
      severity: saved.severity || "HIGH",
      time: "Just now",
      timestamp: Date.now(),
      unread: true,
      type: "hazard",
      hazardId: saved.id,
      message: `${saved.source || 'AI vision'} verified ${saved.type.toLowerCase()} condition. Road risk updated.`
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Recalculate routes with new hazard included
    const updatedHazards = [saved, ...hazards];
    setCurrentRoute(calculateRoutes(DEFAULT_ORIGIN, selectedDestinationId, updatedHazards));

    // Show toast
    addToast({
      type: "success",
      title: "Hazard Reported Successfully",
      message: `${saved.type} at ${saved.location} has been added to the disaster map.`
    });

    return saved;
  };

  // Update Hazard Status
  const updateHazardStatus = (id, newStatus) => {
    const updated = updateHazardService(id, { status: newStatus });
    setHazards(updated);
    addToast({
      type: "info",
      title: "Hazard Status Updated",
      message: `Hazard status updated to ${newStatus}.`
    });
  };

  // Select Hazard & Focus Map
  const selectHazard = (hazard) => {
    setSelectedHazard(hazard);
  };

  // Notification management
  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Route Calculations
  const updateActiveRoute = (destId) => {
    setSelectedDestinationId(destId);
    const routes = calculateRoutes(DEFAULT_ORIGIN, destId, hazards);
    setCurrentRoute(routes);
    addToast({
      type: "info",
      title: "Safe Route Calculated",
      message: `AI route optimized for ${routes.destination.name}. 0 hazards intersected.`
    });
    return routes;
  };

  // Navigation simulation
  const startLiveNavigation = () => {
    setIsNavigating(true);
    setNavWaypointIndex(0);
    addToast({
      type: "success",
      title: "Safe Navigation Started",
      message: "Live telemetry active. Monitoring route for dynamic hazards."
    });
  };

  const stopLiveNavigation = () => {
    setIsNavigating(false);
    setNavWaypointIndex(0);
  };

  // Reset demo
  const resetAllData = () => {
    const reset = resetHazards();
    setHazards(reset);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSettings(DEFAULT_SETTINGS);
    setCurrentRoute(calculateRoutes(DEFAULT_ORIGIN, "dest-1", reset));
    addToast({
      type: "info",
      title: "Demo State Reset",
      message: "All disaster data and settings restored to default baseline."
    });
  };

  return (
    <AppContext.Provider
      value={{
        hazards,
        selectedHazard,
        selectHazard,
        addNewHazard,
        updateHazardStatus,
        settings,
        setSettings,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        clearAllNotifications,
        toasts,
        addToast,
        removeToast,
        currentRoute,
        selectedDestinationId,
        updateActiveRoute,
        isNavigating,
        startLiveNavigation,
        stopLiveNavigation,
        navWaypointIndex,
        setNavWaypointIndex,
        searchQuery,
        setSearchQuery,
        hazardFilter,
        setHazardFilter,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
