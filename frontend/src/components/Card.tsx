import React from 'react';

interface CardProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  highlight?: 'amber' | 'none';
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  action,
  children,
  className = '',
  highlight = 'none',
}) => {
  const highlightClass =
    highlight === 'amber'
      ? 'border-l-4 border-l-amber-500'
      : '';

  return (
    <div
      className={`bg-white dark:bg-[#16172e] border border-slate-200 dark:border-[#282a50] rounded-xl p-5 sm:p-6 transition-colors shadow-sm ${highlightClass} ${className}`}
    >
      {(title || description || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 mb-5 border-b border-slate-100 dark:border-[#282a50]">
          <div>
            {title && (
              <h3 className="text-base font-bold text-slate-950 dark:text-white tracking-tight">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5 font-normal leading-relaxed">
                {description}
              </p>
            )}
          </div>
          {action && <div className="flex items-center gap-2">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
