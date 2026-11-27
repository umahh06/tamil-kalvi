import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, Check, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import { useSoundSettings } from '../../context/SoundContext';

export default function SequencePuzzleEngine({
  prompt,
  promptTa,
  steps = [],
  onComplete
}) {
  const { playSuccess, playTryAgain } = useSoundSettings();
  const [items, setItems] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    // Shuffle steps initially so child must arrange them
    const shuffled = [...steps].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setIsSubmitted(false);
    setIsCorrect(false);
  }, [steps]);

  const moveItem = (index, direction) => {
    if (isSubmitted) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    setItems(newItems);
  };

  const handleCheckOrder = () => {
    // Check if sorted by order
    const correct = items.every((item, idx) => item.order === idx + 1);
    setIsSubmitted(true);
    setIsCorrect(correct);

    if (correct) {
      playSuccess();
      setTimeout(() => {
        onComplete(100, 100);
      }, 1000);
    } else {
      playTryAgain();
      setTimeout(() => {
        setIsSubmitted(false);
      }, 1500);
    }
  };

  return (
    <Card className="p-6 sm:p-8 max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {prompt}
        </h3>
        <p className="text-sm font-semibold text-brand-navy dark:text-blue-400 font-tamil mt-1">
          {promptTa}
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-200 ${
              isSubmitted && isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                : isSubmitted && !isCorrect
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200'
                : 'bg-slate-50 dark:bg-slate-700/60 border-slate-200 dark:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center font-bold text-sm shadow-sm">
                {idx + 1}
              </span>
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 font-tamil">
                {item.text}
              </span>
            </div>

            {/* Reorder Buttons */}
            {!isSubmitted && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-600 disabled:opacity-30 shadow-sm transition-all"
                  title="Move Up"
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  className="p-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-600 disabled:opacity-30 shadow-sm transition-all"
                  title="Move Down"
                >
                  <ArrowDown size={16} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button
          onClick={handleCheckOrder}
          disabled={isSubmitted}
          variant="gold"
          size="lg"
          icon={<Sparkles size={20} />}
          className="w-full sm:w-auto"
        >
          சரிபார்க்கவும் (Check Sequence)
        </Button>
      </div>
    </Card>
  );
}
