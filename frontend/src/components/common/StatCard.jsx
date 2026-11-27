import React from 'react';
import Card from './Card';

export default function StatCard({
  icon,
  iconBg = 'bg-blue-50 dark:bg-blue-950/40 text-blue-600',
  value,
  label,
  labelTa,
  trend,
  className = ''
}) {
  return (
    <Card className={`relative overflow-hidden ${className}`}>
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${iconBg}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {value}
            </span>
            {trend && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                {trend}
              </span>
            )}
          </div>
          <div className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
            {label}
          </div>
          {labelTa && (
            <div className="text-xs text-slate-600 dark:text-slate-400 font-tamil truncate">
              {labelTa}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
