import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { 
  Waves, AlertOctagon, ShieldAlert, CloudRain, Trees, 
  Mountain, Hammer, Ban, AlertTriangle, ShieldCheck, ArrowRight, MapPin 
} from 'lucide-react';
import { RiskBadge, StatusBadge } from './RiskBadge';
import { ConfidenceBar } from './ConfidenceBar';
import { useNavigate } from 'react-router-dom';

// Fix Leaflet Default Icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Helper component to handle map click
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      if (onMapClick) {
        onMapClick({
          lat: parseFloat(e.latlng.lat.toFixed(6)),
          lng: parseFloat(e.latlng.lng.toFixed(6))
        });
      }
    }
  });
  return null;
}

// Helper component to fly to selected coordinates
function MapController({ selectedHazard, center, zoom }) {
  const map = useMap();

  useEffect(() => {
    if (selectedHazard && selectedHazard.lat && selectedHazard.lng) {
      map.flyTo([selectedHazard.lat, selectedHazard.lng], 15, {
        duration: 1.2,
        easeLinearity: 0.25
      });
    } else if (center) {
      map.setView(center, zoom || 13);
    }
  }, [selectedHazard, center, zoom, map]);

  return null;
}

// Create custom SVG HTML Marker icon for hazards
function createHazardIcon(hazard) {
  const isHigh = hazard.severity === 'HIGH' || hazard.severity === 'CRITICAL';
  const isMed = hazard.severity === 'MEDIUM';

  const ringColor = isHigh ? 'rgba(239, 68, 68, 0.4)' : isMed ? 'rgba(245, 158, 11, 0.4)' : 'rgba(34, 197, 94, 0.4)';
  const pinBg = isHigh ? '#EF4444' : isMed ? '#F59E0B' : '#22C55E';
  const strokeColor = isHigh ? '#B91C1C' : isMed ? '#D97706' : '#15803D';

  const iconHtml = `
    <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
      <div style="position: absolute; width: 40px; height: 40px; border-radius: 50%; background: ${ringColor}; animation: radarPing 2s infinite ease-out;"></div>
      <div style="position: relative; width: 32px; height: 32px; border-radius: 50%; background: ${pinBg}; border: 2.5px solid #FFFFFF; box-shadow: 0 0 16px ${pinBg}; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      </div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-hazard-pin',
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -22]
  });
}

// User location marker icon
function createUserLocationIcon() {
  const iconHtml = `
    <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
      <div style="position: absolute; width: 36px; height: 36px; border-radius: 50%; background: rgba(108, 92, 231, 0.4); animation: radarPing 2.5s infinite ease-out;"></div>
      <div style="position: relative; width: 22px; height: 22px; border-radius: 50%; background: #6C5CE7; border: 3px solid #FFFFFF; box-shadow: 0 0 15px #6C5CE7;"></div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-user-pin',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
}

// Destination marker icon
function createDestinationIcon() {
  const iconHtml = `
    <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
      <div style="position: relative; width: 30px; height: 30px; border-radius: 8px; background: #22C55E; border: 2px solid #FFFFFF; box-shadow: 0 0 15px #22C55E; display: flex; align-items: center; justify-content: center; color: white;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 6v12M6 12h12"/>
        </svg>
      </div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-dest-pin',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
}

export function MapView({
  hazards = [],
  selectedHazard = null,
  onSelectHazard,
  center = [13.0569, 80.2425], // Chennai default
  zoom = 13,
  height = "100%",
  showUserLocation = true,
  userLocation = [13.0418, 80.2341], // T. Nagar
  showRoutes = false,
  normalRoute = null,
  safeRoute = null,
  activeWaypoint = null,
  onMapClick = null,
  pickedLocation = null,
  mapTheme = "dark"
}) {
  const navigate = useNavigate();

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden border border-border-subtle shadow-2xl ${mapTheme === 'dark' ? 'dark-tiles' : ''}`} style={{ height }}>
      {/* Map Overlay Badges */}
      <div className="absolute top-4 left-4 z-[400] flex items-center gap-2 pointer-events-none">
        <div className="px-3 py-1.5 rounded-lg bg-background-glass backdrop-blur-md border border-border-subtle shadow-lg text-xs font-semibold flex items-center gap-2 text-text-primary pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Radar Feed — Chennai Sector</span>
        </div>
      </div>

      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <MapController selectedHazard={selectedHazard} center={center} zoom={zoom} />
        {onMapClick && <MapClickHandler onMapClick={onMapClick} />}

        {/* Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        {/* User Location Marker */}
        {showUserLocation && userLocation && (
          <Marker position={userLocation} icon={createUserLocationIcon()}>
            <Popup>
              <div className="p-3 text-xs">
                <div className="font-bold text-accent mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Your Location
                </div>
                <div className="text-text-secondary">T. Nagar Command Center</div>
                <div className="text-[10px] text-text-muted mt-1 font-mono">{userLocation[0]}, {userLocation[1]}</div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Picked Location Marker for Report Page */}
        {pickedLocation && (
          <Marker position={[pickedLocation.lat, pickedLocation.lng]}>
            <Popup>
              <div className="p-2 text-xs">
                <div className="font-bold text-accent">Selected Report Point</div>
                <div className="font-mono text-[10px] text-text-secondary mt-1">
                  Lat: {pickedLocation.lat}, Lng: {pickedLocation.lng}
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Normal Unsafe Route (Red Dashed) */}
        {showRoutes && normalRoute && normalRoute.coordinates && (
          <>
            <Polyline
              positions={normalRoute.coordinates}
              color="#EF4444"
              weight={5}
              opacity={0.85}
              dashArray="8, 8"
            />
            {/* End Destination Marker */}
            <Marker
              position={normalRoute.coordinates[normalRoute.coordinates.length - 1]}
              icon={createDestinationIcon()}
            >
              <Popup>
                <div className="p-3 text-xs">
                  <div className="font-bold text-emerald-400 mb-1">Destination Target</div>
                  <div className="text-text-primary font-semibold">{normalRoute.destinationName || "Hospital"}</div>
                  <div className="text-[11px] text-text-secondary mt-1">Status: Operational (Receiving)</div>
                </div>
              </Popup>
            </Marker>
          </>
        )}

        {/* AI Safe Route (Glowing Green & Purple) */}
        {showRoutes && safeRoute && safeRoute.coordinates && (
          <>
            {/* Outer Glow Polyline */}
            <Polyline
              positions={safeRoute.coordinates}
              color="#6C5CE7"
              weight={9}
              opacity={0.35}
            />
            {/* Core Safe Polyline */}
            <Polyline
              positions={safeRoute.coordinates}
              color="#22C55E"
              weight={5}
              opacity={0.95}
            />
          </>
        )}

        {/* Active Vehicle Waypoint during Navigation Simulation */}
        {activeWaypoint && (
          <Marker position={activeWaypoint} icon={createUserLocationIcon()}>
            <Popup>
              <div className="p-2 text-xs font-semibold text-accent">
                🚑 Live Emergency Unit In Transit
              </div>
            </Popup>
          </Marker>
        )}

        {/* Hazard Markers & Danger Buffer Zones */}
        {hazards.map((hazard) => {
          if (!hazard.lat || !hazard.lng) return null;
          const isHigh = hazard.severity === 'HIGH';

          return (
            <React.Fragment key={hazard.id}>
              {/* Danger Buffer Radius */}
              <Circle
                center={[hazard.lat, hazard.lng]}
                radius={hazard.affectedRadius || 350}
                pathOptions={{
                  color: isHigh ? '#EF4444' : '#F59E0B',
                  fillColor: isHigh ? '#EF4444' : '#F59E0B',
                  fillOpacity: isHigh ? 0.18 : 0.12,
                  weight: 1.5,
                  dashArray: '4, 4'
                }}
              />

              {/* Marker Pin */}
              <Marker
                position={[hazard.lat, hazard.lng]}
                icon={createHazardIcon(hazard)}
                eventHandlers={{
                  click: () => {
                    if (onSelectHazard) onSelectHazard(hazard);
                  }
                }}
              >
                <Popup>
                  <div className="p-3.5 max-w-[280px]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-text-primary tracking-wide uppercase flex items-center gap-1.5">
                        {hazard.type}
                      </span>
                      <RiskBadge severity={hazard.severity} size="sm" showIcon={false} />
                    </div>

                    <h4 className="text-sm font-bold text-text-primary mb-1">
                      {hazard.location}
                    </h4>

                    {hazard.address && (
                      <p className="text-[11px] text-text-muted mb-2 line-clamp-1">
                        {hazard.address}
                      </p>
                    )}

                    <div className="space-y-1.5 text-xs text-text-secondary bg-background-primary/70 rounded-lg p-2.5 mb-2.5 border border-white/5 font-mono">
                      <div className="flex justify-between">
                        <span className="text-text-muted">Status:</span>
                        <span className={`font-bold ${isHigh ? 'text-red-400' : 'text-amber-400'}`}>
                          {hazard.status || 'BLOCKED'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Confidence:</span>
                        <span className="text-accent-light font-bold">{hazard.confidence}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Source:</span>
                        <span className="text-text-primary">{hazard.source || 'AI Vision'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Reported:</span>
                        <span className="text-text-primary">{hazard.reported || '2 min ago'}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/emergency')}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors shadow-glow-accent"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Reroute Around</span>
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
