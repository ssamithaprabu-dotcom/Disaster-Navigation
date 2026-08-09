import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, CheckCheck, Trash2, AlertTriangle, 
  ShieldCheck, Waves, X, ArrowRight, ExternalLink 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RiskBadge } from './RiskBadge';

export function NotificationPanel({ isOpen, onClose }) {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead, 
    clearAllNotifications, 
    selectHazard, 
    hazards 
  } = useApp();
  const panelRef = useRef(null);
  const navigate = useNavigate();

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleNotificationClick = (notif) => {
    markNotificationRead(notif.id);
    if (notif.hazardId) {
      const hazard = hazards.find(h => h.id === notif.hazardId);
      if (hazard) {
        selectHazard(hazard);
        navigate('/dashboard');
        onClose();
        return;
      }
    }
    if (notif.type === "route") {
      navigate('/emergency');
      onClose();
    }
  };

  return (
    <div
      ref={panelRef}
      className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-background-card/95 backdrop-blur-xl border border-border-subtle shadow-2xl z-[1000] overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-border-subtle bg-background-secondary/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent/15 text-accent border border-accent/30">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">Disaster Alerts</h3>
            <p className="text-[11px] text-text-muted">{unreadCount} unread incident notifications</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
              title="Mark all as read"
            >
              <CheckCheck className="w-4 h-4 text-accent" />
            </button>
          )}
          <button
            onClick={clearAllNotifications}
            className="p-1.5 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Clear all alerts"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-text-muted">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-20 text-accent" />
            <p className="text-xs">No active alerts at this moment.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleNotificationClick(notif)}
              className={`p-3.5 hover:bg-background-hover/70 transition-colors cursor-pointer flex items-start gap-3 ${
                notif.unread ? "bg-accent/5" : ""
              }`}
            >
              {/* Status Dot / Icon */}
              <div className="mt-1 shrink-0">
                {notif.severity === "HIGH" ? (
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                ) : notif.severity === "MEDIUM" ? (
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                ) : (
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <h4 className={`text-xs font-bold truncate ${notif.unread ? "text-text-primary" : "text-text-secondary"}`}>
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-text-muted font-mono shrink-0">
                    {notif.time}
                  </span>
                </div>

                <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed mb-1.5">
                  {notif.message}
                </p>

                <div className="flex items-center justify-between text-[10px] text-text-muted">
                  <span className="truncate">{notif.location}</span>
                  <span className="text-accent flex items-center gap-0.5 hover:underline">
                    View <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-background-secondary/80 border-t border-border-subtle text-center">
        <button
          onClick={() => {
            navigate('/emergency');
            onClose();
          }}
          className="text-xs font-semibold text-accent hover:text-accent-light flex items-center justify-center gap-1 w-full py-1"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Launch Emergency Safe Router</span>
        </button>
      </div>
    </div>
  );
}
