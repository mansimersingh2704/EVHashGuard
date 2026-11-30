import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'highlight';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon | React.ReactNode;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loading = false,
  disabled,
  className = '',
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-bold rounded-lg transition-colors focus-ring disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs h-8 px-3 gap-1.5',
    md: 'text-sm h-9 px-4 gap-2',
    lg: 'text-base h-10 px-5 gap-2.5',
  }[size];

  const variantClasses = {
    // Solid high-contrast slate-900 / midnight primary button
    primary:
      'bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 shadow-sm active:bg-black',
    // Rich indigo/midnight highlight button ("⚡ Minimize" style in reference)
    highlight:
      'bg-[#282255] hover:bg-[#383170] text-white border border-indigo-700/60 shadow-sm active:bg-[#1f1a45]',
    // Clean high-contrast secondary button
    secondary:
      'bg-white dark:bg-[#16172e] border border-slate-300 dark:border-[#2f3260] text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#1f213f] shadow-sm',
    // Ghost
    ghost:
      'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1f213f]',
    // Danger button
    danger:
      'bg-white dark:bg-[#16172e] hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-900 shadow-sm',
  }[variant];

  const renderIcon = () => {
    if (loading) {
      return <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />;
    }
    if (!Icon) return null;
    if (React.isValidElement(Icon)) {
      return Icon;
    }
    const Component = Icon as LucideIcon;
    return <Component className="w-4 h-4 flex-shrink-0" />;
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {renderIcon()}
      {children && <span>{children}</span>}
    </button>
  );
};
