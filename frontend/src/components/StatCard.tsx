import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  color?: 'blue' | 'emerald' | 'amber' | 'rose' | 'cyan';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
}) => {
  return (
    <div className="bg-white dark:bg-[#16172e] border border-slate-200 dark:border-[#282a50] rounded-xl p-5 transition-colors shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
            {title}
          </p>
          <div className="text-3xl font-black text-slate-950 dark:text-white mt-1.5 tracking-tight">
            {value}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium truncate">
              {subtitle}
            </p>
          )}
        </div>
        <div className="p-3 rounded-xl bg-amber-500/10 dark:bg-[#101124] text-amber-500 border border-amber-500/30 flex-shrink-0">
          <Icon className="w-5 h-5 stroke-[2.2]" />
        </div>
      </div>
    </div>
  );
};
