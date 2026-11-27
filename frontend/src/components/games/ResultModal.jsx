import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, RefreshCw, ArrowRight, MapPin, Award, Coins } from 'lucide-react';
import Button from '../common/Button';
import StarRating from '../common/StarRating';
import { useSoundSettings } from '../../context/SoundContext';

export default function ResultModal({
  isOpen,
  stars = 0,
  tokens = 0,
  score = 0,
  maxScore = 0,
  message = "Great effort!",
  messageTa = "சபாஷ்! அருமையான முயற்சி!",
  hasNextLevel = false,
  onNextLevel,
  onReplay,
  onBackToMap
}) {
  const { playFanfare, playTryAgain } = useSoundSettings();

  useEffect(() => {
    if (isOpen) {
      if (stars >= 1) {
        playFanfare();
        // Fire confetti explosion
        try {
          confetti({
            particleCount: stars === 3 ? 100 : 60,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          console.warn("Confetti error", e);
        }
      } else {
        playTryAgain();
      }
    }
  }, [isOpen, stars]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity" />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-elevated border border-slate-100 dark:border-slate-700 text-center z-10 animate-fade-in">
        
        {/* Decorative Badge Icon */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-4xl mb-4 shadow-soft">
          {stars >= 2 ? '🏆' : stars === 1 ? '🌟' : '💪'}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-1">
          {stars >= 1 ? 'நிலை முடிந்தது!' : 'மீண்டும் முயற்சிப்போம்!'}
        </h3>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-5">
          {stars >= 1 ? 'Level Completed!' : 'Keep Practicing!'}
        </p>

        {/* Stars Earned */}
        <div className="py-3 px-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl mb-5 flex flex-col items-center gap-2">
          <StarRating stars={stars} size={32} />
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
            {stars === 3 ? 'மூன்று நட்சத்திரங்கள்! (3 Stars - Perfect!)' : `${stars} / 3 Stars`}
          </div>
        </div>

        {/* Tokens & Score Summary */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-center justify-center gap-2">
            <Coins size={20} className="text-amber-500" />
            <div className="text-left">
              <div className="text-xs text-amber-700 dark:text-amber-400 font-bold">Tokens</div>
              <div className="text-base font-extrabold text-amber-900 dark:text-amber-200">+{tokens}</div>
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 flex items-center justify-center gap-2">
            <Award size={20} className="text-emerald-500" />
            <div className="text-left">
              <div className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">Accuracy</div>
              <div className="text-base font-extrabold text-emerald-900 dark:text-emerald-200">{maxScore > 0 ? Math.round((score / maxScore) * 100) : 100}%</div>
            </div>
          </div>
        </div>

        {/* Motivational Feedback */}
        <p className="text-base font-bold text-brand-navy dark:text-blue-400 font-tamil mb-1">
          {messageTa}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-8">
          {message}
        </p>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {hasNextLevel && stars >= 1 && (
            <Button
              onClick={onNextLevel}
              variant="gold"
              size="lg"
              icon={<ArrowRight size={20} />}
              className="w-full"
            >
              அடுத்த நிலை (Next Level)
            </Button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <Button
              onClick={onReplay}
              variant="secondary"
              size="md"
              icon={<RefreshCw size={16} />}
              className="w-full"
            >
              மீண்டும் (Replay)
            </Button>
            <Button
              onClick={onBackToMap}
              variant="outline"
              size="md"
              icon={<MapPin size={16} />}
              className="w-full"
            >
              வரைபடம் (Map)
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
