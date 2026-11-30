import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface DigestTextProps {
  value?: string;
  digest?: string;
  truncate?: boolean;
  full?: boolean;
  truncatePrefix?: number;
  truncateSuffix?: number;
  className?: string;
}

export const DigestText: React.FC<DigestTextProps> = ({
  value,
  digest,
  truncate = true,
  full = false,
  truncatePrefix = 12,
  truncateSuffix = 8,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const rawVal = value ?? digest ?? '';

  if (!rawVal) {
    return <span className="text-slate-400 font-mono text-xs">—</span>;
  }

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(rawVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const isTruncated = !full && truncate && !expanded && rawVal.length > truncatePrefix + truncateSuffix + 3;

  const display = isTruncated
    ? `${rawVal.slice(0, truncatePrefix)}...${rawVal.slice(-truncateSuffix)}`
    : rawVal;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-midnight-950/90 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 ${className}`}
      title={rawVal}
    >
      <span
        onClick={() => isTruncated && setExpanded(true)}
        className={isTruncated ? 'cursor-pointer hover:underline' : ''}
      >
        {display}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="text-slate-400 hover:text-amber-500 transition-colors p-0.5 ml-0.5"
        title={copied ? 'Copied to clipboard' : 'Copy digest'}
        aria-label="Copy digest"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>
    </span>
  );
};
