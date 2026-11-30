import React from 'react';

interface LoadingSpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  label = 'Loading...',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 gap-3 text-center ${className}`}>
      <div
        className={`${sizeClasses} border-accent-600 border-t-transparent rounded-full animate-spin`}
      />
      {label && (
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          {label}
        </p>
      )}
    </div>
  );
};
