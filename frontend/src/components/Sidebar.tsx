import React from 'react';
import {
  LayoutDashboard,
  FlaskConical,
  Zap,
  Radio,
  ShieldAlert,
  ArrowUpCircle,
  Bug,
  AlertTriangle,
  FileText,
  BookOpen,
  Shield,
  X,
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onSelectPage: (page: string) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onSelectPage,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'hash_lab', label: 'Hash laboratory', icon: FlaskConical },
    { id: 'collision', label: 'Collision analysis', icon: Zap },
    { id: 'ev_simulator', label: 'EV simulator', icon: Radio },
    { id: 'legacy_md5', label: 'Legacy MD5', icon: ShieldAlert },
    { id: 'migration', label: 'SHA-3 migration', icon: ArrowUpCircle },
    { id: 'attacks', label: 'Attack simulator', icon: Bug },
    { id: 'risk', label: 'Risk analysis', icon: AlertTriangle },
    { id: 'audit', label: 'Audit logs', icon: FileText },
    { id: 'docs', label: 'Documentation', icon: BookOpen },
  ];

  const handleSelect = (id: string) => {
    onSelectPage(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 w-[240px] bg-[#101124] border-r border-[#1e2040] flex flex-col z-50 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-[#1e2040] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-amber-500/20 flex-shrink-0">
              <Shield className="w-4 h-4 fill-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-bold text-sm text-white tracking-tight block">
                EVHashGuard
              </span>
              <span className="text-[11px] font-mono text-amber-400 block leading-tight font-medium">
                CSMS Security
              </span>
            </div>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation items */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-ring text-left ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-400 font-bold border-r-2 border-amber-500'
                    : 'text-slate-300 hover:text-white hover:bg-[#1a1c38]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-amber-400' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Meta */}
        <div className="p-4 border-t border-[#1e2040] text-xs text-slate-400 bg-[#0c0d18]">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-medium">Protocol</span>
            <span className="font-mono text-amber-400 font-bold">OCPP 1.6-J</span>
          </div>
          <div className="flex items-center justify-between mt-1.5">
            <span className="text-slate-400 font-medium">Target hash</span>
            <span className="font-mono text-amber-400 font-bold">HMAC-SHA3</span>
          </div>
        </div>
      </aside>
    </>
  );
};
