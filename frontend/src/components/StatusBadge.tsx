import React from 'react';

interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = '',
  size = 'md',
}) => {
  const norm = (status || '').trim().toUpperCase();

  let colorClasses =
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

  if (
    norm === 'RECOMMENDED' ||
    norm === 'PASS' ||
    norm === 'SECURE' ||
    norm === 'LOW' ||
    norm === 'SUCCESS' ||
    norm === 'DETECTED' ||
    norm === 'READY' ||
    norm === 'CONNECTED'
  ) {
    colorClasses =
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60';
  } else if (
    norm === 'WEAK' ||
    norm === 'MEDIUM' ||
    norm === 'WARNING' ||
    norm === 'PENDING' ||
    norm === 'CHECKING'
  ) {
    colorClasses =
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60';
  } else if (
    norm === 'BROKEN' ||
    norm === 'FAIL' ||
    norm === 'CRITICAL' ||
    norm === 'HIGH' ||
    norm === 'UNDETECTED' ||
    norm === 'ERROR' ||
    norm === 'DISALLOWED' ||
    norm === 'OFFLINE'
  ) {
    colorClasses =
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60';
  } else if (norm === 'MIGRATED' || norm === 'ENVELOPED') {
    colorClasses =
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/60';
  }

  // Format label: title case for readability, preserving standard abbreviations
  const formatLabel = (raw: string) => {
    if (raw === 'MD5' || raw === 'SHA-1' || raw === 'SHA-256' || raw === 'SHA3-256' || raw === 'OCPP') {
      return raw;
    }
    return raw
      .toLowerCase()
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  };

  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-0.5';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${sizeClasses} ${colorClasses} ${className}`}
    >
      {formatLabel(status || 'Unknown')}
    </span>
  );
};
