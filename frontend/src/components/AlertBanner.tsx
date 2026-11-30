import React from 'react';
import { AlertTriangle, Info, CheckCircle2, XCircle } from 'lucide-react';

interface AlertBannerProps {
  type?: 'warning' | 'info' | 'success' | 'error';
  title?: string;
  message: string;
  action?: React.ReactNode;
  className?: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  type = 'warning',
  title,
  message,
  action,
  className = '',
}) => {
  const styles = {
    warning: {
      bg: 'bg-amber-50/80 dark:bg-amber-950/20 border-amber-300/80 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 border-l-4 border-l-amber-500',
      icon: AlertTriangle,
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    info: {
      bg: 'bg-slate-50 dark:bg-midnight-850 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 border-l-4 border-l-amber-500',
      icon: Info,
      iconColor: 'text-amber-500 dark:text-amber-400',
    },
    success: {
      bg: 'bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-300/80 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200 border-l-4 border-l-emerald-500',
      icon: CheckCircle2,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    error: {
      bg: 'bg-rose-50/80 dark:bg-rose-950/20 border-rose-300/80 dark:border-rose-800/60 text-rose-900 dark:text-rose-200 border-l-4 border-l-rose-500',
      icon: XCircle,
      iconColor: 'text-rose-600 dark:text-rose-400',
    },
  }[type];

  const Icon = styles.icon;

  return (
    <div
      className={`p-4 rounded-xl border flex items-start gap-3 text-sm leading-relaxed ${styles.bg} ${className}`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${styles.iconColor}`} />
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="font-semibold text-slate-900 dark:text-white mb-0.5">
            {title}
          </h4>
        )}
        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">{message}</p>
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
};
