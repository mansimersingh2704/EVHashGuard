import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Menu, Sun, Moon, RefreshCw, Shield } from 'lucide-react';

interface TopNavProps {
  currentPageTitle: string;
  onRefresh?: () => void;
  onToggleMobileSidebar?: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentPageTitle,
  onRefresh,
  onToggleMobileSidebar,
  darkMode,
  onToggleTheme,
}) => {
  const [isHealthy, setIsHealthy] = useState<boolean | null>(null);

  const checkStatus = async () => {
    try {
      const data = await api.getHealth();
      setIsHealthy(data.status === 'healthy');
    } catch {
      setIsHealthy(false);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-[#16172e] border-b border-[#232442] px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 transition-colors">
      <div className="flex items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#1f213f] focus-ring"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* Brand logo in amber rounded box matching screenshot */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-amber-500/20 flex-shrink-0">
            <Shield className="w-4 h-4 fill-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base sm:text-lg text-white tracking-tight">
                EVHashGuard
              </span>
              {/* Amber pill badge matching screenshot ("CSET302: Automata Theory & Computability") */}
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-[#101124] border border-amber-500/50 text-amber-400">
                CSET302: OCPP 1.6-J & SHA3-256
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1f213f] transition-colors focus-ring"
            title="Refresh data"
            aria-label="Refresh data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}

        {/* Status Indicator matching screenshot ("Backend Connected" pill) */}
        <div
          className="flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-[#101124] border border-slate-700 text-slate-200"
          title={
            isHealthy === true
              ? 'Backend API connected'
              : isHealthy === false
              ? 'Backend API offline'
              : 'Connecting to API...'
          }
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isHealthy === true
                ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                : isHealthy === false
                ? 'bg-rose-500'
                : 'bg-amber-400 animate-pulse'
            }`}
          />
          <span className="text-xs font-medium">
            {isHealthy === true
              ? 'Backend Connected'
              : isHealthy === false
              ? 'Backend Offline'
              : 'Connecting...'}
          </span>
        </div>

        {/* Theme Toggle Button: circular amber sun button matching screenshot */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-8 h-8 rounded-full bg-[#101124] border border-slate-700 flex items-center justify-center text-amber-400 hover:text-amber-300 hover:border-amber-500/60 transition-colors focus-ring"
          title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {darkMode ? <Sun className="w-4 h-4 fill-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
