import React from 'react';

export default function ProgressBar({
  value = 0,
  max = 100,
  color = 'bg-brand-navy',
  height = 'h-3',
  showLabel = false,
  className = ''
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-1">
          <span>{percentage}% Complete</span>
          <span>{value}/{max}</span>
        </div>
      )}
      <div className={`w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
