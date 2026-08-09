import React, { useState } from 'react';
import { 
  Search, Bell, MapPin, Shield, Menu, 
  Radio, CheckCircle2, User, ChevronDown 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NotificationPanel } from './NotificationPanel';

export function Navbar({ onMobileMenuToggle, pageTitle = "Disaster Live Map" }) {
  const { notifications, searchQuery, setSearchQuery, settings } = useApp();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-background-secondary/80 backdrop-blur-xl border-b border-border-subtle flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile Menu Toggle & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="md:hidden p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-background-hover transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-text-primary tracking-tight">
            {pageTitle}
          </h2>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>AI Emergency Response Active</span>
          </div>
        </div>
      </div>

      {/* Center: Search Box */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search location, road or hazard (e.g. Anna Salai, Flood)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-background-primary/80 border border-border-subtle text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Location Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background-primary/60 border border-border-subtle text-xs text-text-secondary">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span className="font-semibold text-text-primary">Chennai, TN</span>
        </div>

        {/* Emergency Status Pill */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ROUTING READY</span>
        </div>

        {/* Notification Bell with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className={`p-2.5 rounded-xl border transition-all relative ${
              isNotifOpen
                ? "bg-accent/20 border-accent text-accent"
                : "bg-background-primary/80 border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent/40"
            }`}
            title="Disaster Alerts"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-black flex items-center justify-center border-2 border-background-secondary animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          <NotificationPanel
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
          />
        </div>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-border-subtle">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-accent to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-glow-accent border border-white/20">
            EM
          </div>
          <div className="hidden xl:block text-left text-xs">
            <p className="font-bold text-text-primary leading-tight">Officer Sam</p>
            <p className="text-[10px] text-accent-light font-medium">Disaster Ops HQ</p>
          </div>
        </div>
      </div>
    </header>
  );
}
