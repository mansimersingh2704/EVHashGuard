import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  action?: React.ReactNode;
  formula?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  badge,
  actions,
  action,
  formula,
}) => {
  const rightSlot = actions || action;

  return (
    <div className="w-full bg-[#16172e] text-white border-b-2 border-amber-500 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 shadow-md">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            {title}
          </h1>
          {badge}
        </div>

        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
          {description}
        </p>

        {/* Formal Definition pill matching the screenshot */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#101124] border border-[#2b2d50] text-xs font-mono text-slate-200 shadow-inner">
          <span className="text-amber-400 font-bold">Formal Specification:</span>
          <span className="text-amber-200 font-medium">
            {formula || 'HMAC-SHA3-256 (RFC 8785 JCS, FIPS 202, OCPP 1.6-J)'}
          </span>
        </div>

        {rightSlot && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {rightSlot}
          </div>
        )}
      </div>
    </div>
  );
};
