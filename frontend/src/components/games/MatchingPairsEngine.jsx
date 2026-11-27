import React, { useState, useEffect } from 'react';
import { Volume2, Check } from 'lucide-react';
import Card from '../common/Card';
import { speakTamil } from '../../utils/speechEngine';
import { useSoundSettings } from '../../context/SoundContext';

export default function MatchingPairsEngine({
  pairs = [],
  onComplete
}) {
  const { playSuccess, playTryAgain } = useSoundSettings();
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [shuffledRight, setShuffledRight] = useState([]);
  const [matchedIds, setMatchedIds] = useState(new Set());

  useEffect(() => {
    // Shuffle the right side items
    const shuffled = [...pairs].sort(() => Math.random() - 0.5);
    setShuffledRight(shuffled);
    setMatchedIds(new Set());
    setSelectedLeft(null);
  }, [pairs]);

  const handleLeftClick = (item) => {
    if (matchedIds.has(item.id)) return;
    speakTamil(item.tamil);
    setSelectedLeft(item);
  };

  const handleRightClick = (item) => {
    if (matchedIds.has(item.id)) return;
    if (!selectedLeft) return;

    if (selectedLeft.id === item.id) {
      // Correct Match!
      playSuccess();
      const updated = new Set(matchedIds);
      updated.add(item.id);
      setMatchedIds(updated);
      setSelectedLeft(null);

      if (updated.size === pairs.length) {
        setTimeout(() => {
          onComplete(pairs.length * 10, pairs.length * 10);
        }, 800);
      }
    } else {
      // Wrong Match
      playTryAgain();
      setSelectedLeft(null);
    }
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Match the Pairs (ஜோடிப் பொருத்துக)
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-tamil mt-1">
          இடதுபுறத் தமிழ் சொல்லைத் தொட்டு, வலதுபுறப் பொருளுடன் இணைக்கவும்.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-2xl mx-auto">
        {/* Left Column (Tamil Words) */}
        <div className="space-y-3">
          {pairs.map((item) => {
            const isMatched = matchedIds.has(item.id);
            const isSelected = selectedLeft?.id === item.id;

            return (
              <button
                key={`left_${item.id}`}
                onClick={() => handleLeftClick(item)}
                disabled={isMatched}
                className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 min-h-[64px] ${
                  isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300 opacity-60'
                    : isSelected
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-brand-navy ring-2 ring-brand-navy text-brand-navy dark:text-blue-300 scale-102 shadow-md'
                    : 'bg-white dark:bg-slate-700/60 border-slate-200 dark:border-slate-600 hover:border-slate-300 text-slate-800 dark:text-slate-100 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-tamil font-bold">
                    {item.tamil}
                  </span>
                </div>
                {isMatched ? (
                  <Check size={18} className="text-emerald-600 shrink-0" />
                ) : (
                  <Volume2 size={16} className="text-slate-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column (English Meanings & Icons) */}
        <div className="space-y-3">
          {shuffledRight.map((item) => {
            const isMatched = matchedIds.has(item.id);

            return (
              <button
                key={`right_${item.id}`}
                onClick={() => handleRightClick(item)}
                disabled={isMatched}
                className={`w-full p-4 rounded-2xl border-2 flex items-center gap-3 text-left transition-all duration-200 min-h-[64px] ${
                  isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300 opacity-60'
                    : 'bg-white dark:bg-slate-700/60 border-slate-200 dark:border-slate-600 hover:border-brand-navy text-slate-800 dark:text-slate-100 shadow-sm hover:scale-101'
                }`}
              >
                <span className="text-2xl shrink-0">{item.icon}</span>
                <span className="text-sm sm:text-base font-semibold leading-tight">
                  {item.english}
                </span>
                {isMatched && (
                  <Check size={18} className="text-emerald-600 shrink-0 ml-auto" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
