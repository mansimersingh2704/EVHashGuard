import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface SegmentOption<T extends string = string> {
  id: T;
  label: string;
  description?: string;
  icon?: LucideIcon;
  badge?: string;
}

interface SegmentedControlProps<T extends string = string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  className = '',
}: SegmentedControlProps<T>) {
  const selectedOption = options.find((o) => o.id === value);

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-midnight-950 border border-slate-200 dark:border-slate-800 w-full sm:w-auto">
        {options.map((opt) => {
          const isSelected = opt.id === value;
          const Icon = opt.icon;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all focus-ring ${
                isSelected
                  ? 'bg-midnight-850 text-white dark:bg-midnight-800 dark:text-amber-300 shadow-sm border border-midnight-750'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
              <span>{opt.label}</span>
              {opt.badge && (
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded font-mono ${
                    isSelected
                      ? 'bg-amber-500 text-midnight-950 font-semibold'
                      : 'bg-slate-200 dark:bg-midnight-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {opt.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {selectedOption?.description && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {selectedOption.description}
        </p>
      )}
    </div>
  );
}
