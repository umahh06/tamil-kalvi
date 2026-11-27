import React from 'react';
import { Lock, Sparkles, Check } from 'lucide-react';
import Card from '../common/Card';

export default function BadgeCard({ badge }) {
  const isUnlocked = badge.is_unlocked;

  return (
    <Card
      className={`p-5 flex flex-col items-center text-center transition-all ${
        isUnlocked
          ? 'bg-gradient-to-b from-white to-amber-50/50 dark:from-slate-800 dark:to-slate-800/80 border-amber-200 dark:border-amber-800/60 shadow-soft hover:shadow-elevated hover:scale-102'
          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 opacity-60'
      }`}
    >
      {/* Icon Circle */}
      <div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 shadow-inner relative ${
          isUnlocked
            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 border border-amber-300 dark:border-amber-700'
            : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
        }`}
      >
        {badge.icon}
        {isUnlocked ? (
          <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
            <Check size={14} className="stroke-[3]" />
          </span>
        ) : (
          <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-200 flex items-center justify-center shadow-sm">
            <Lock size={12} />
          </span>
        )}
      </div>

      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
        {badge.title}
      </h4>
      <p className="text-xs font-semibold text-brand-navy dark:text-blue-400 font-tamil mt-0.5">
        {badge.title_ta}
      </p>

      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
        {badge.description}
      </p>

      {isUnlocked && badge.unlocked_at && (
        <span className="mt-3 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
          Unlocked
        </span>
      )}
      {!isUnlocked && (
        <span className="mt-3 text-[10px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded-full">
          Locked
        </span>
      )}
    </Card>
  );
}
