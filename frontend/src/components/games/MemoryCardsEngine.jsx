import React, { useState, useEffect } from 'react';
import Card from '../common/Card';
import { speakTamil } from '../../utils/speechEngine';
import { useSoundSettings } from '../../context/SoundContext';

export default function MemoryCardsEngine({
  cards = [],
  onComplete
}) {
  const { playSuccess, playTryAgain, playFlip } = useSoundSettings();
  const [deck, setDeck] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(new Set());
  const [turns, setTurns] = useState(0);

  useEffect(() => {
    // Duplicate cards to make matching pairs
    const pairDeck = [];
    cards.forEach((card, idx) => {
      pairDeck.push({ ...card, uniqueId: `${card.id}_1`, pairKey: card.id });
      pairDeck.push({ ...card, uniqueId: `${card.id}_2`, pairKey: card.id });
    });
    // Shuffle
    pairDeck.sort(() => Math.random() - 0.5);
    setDeck(pairDeck);
    setFlippedIndices([]);
    setMatchedPairs(new Set());
    setTurns(0);
  }, [cards]);

  const handleCardClick = (index) => {
    if (flippedIndices.length === 2) return;
    if (flippedIndices.includes(index)) return;
    const card = deck[index];
    if (matchedPairs.has(card.pairKey)) return;

    playFlip();
    speakTamil(card.label);

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setTurns((prev) => prev + 1);
      const card1 = deck[nextFlipped[0]];
      const card2 = deck[nextFlipped[1]];

      if (card1.pairKey === card2.pairKey) {
        // Matched!
        playSuccess();
        const updated = new Set(matchedPairs);
        updated.add(card1.pairKey);
        setMatchedPairs(updated);
        setFlippedIndices([]);

        if (updated.size === cards.length) {
          setTimeout(() => {
            onComplete(cards.length * 15, cards.length * 15);
          }, 900);
        }
      } else {
        // Not matched - flip back after delay
        setTimeout(() => {
          playTryAgain();
          setFlippedIndices([]);
        }, 1100);
      }
    }
  };

  const gridCols = cards.length <= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4';

  return (
    <Card className="p-6 sm:p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Memory Match (நினைவாற்றல் விளையாட்டு)
          </h3>
          <p className="text-xs text-slate-500 font-tamil">
            ஜோடி அட்டைகளைக் கண்டறிந்து பொருத்துங்கள்!
          </p>
        </div>
        <div className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
          Turns: {turns}
        </div>
      </div>

      <div className={`grid ${gridCols} gap-3 sm:gap-4`}>
        {deck.map((card, idx) => {
          const isFlipped = flippedIndices.includes(idx) || matchedPairs.has(card.pairKey);
          const isMatched = matchedPairs.has(card.pairKey);

          return (
            <button
              key={card.uniqueId}
              type="button"
              onClick={() => handleCardClick(idx)}
              className={`h-28 sm:h-32 rounded-2xl border-2 flex flex-col items-center justify-center p-2 text-center transition-all duration-300 transform select-none ${
                isFlipped
                  ? isMatched
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 scale-98 shadow-sm'
                    : 'bg-blue-50 dark:bg-blue-950/60 border-brand-navy dark:border-blue-400 scale-102 shadow-md'
                  : 'bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 border-slate-300 dark:border-slate-600 hover:scale-102 hover:shadow-soft'
              }`}
            >
              {isFlipped ? (
                <>
                  <span className="text-3xl sm:text-4xl mb-1">{card.icon}</span>
                  <span className="text-xs sm:text-sm font-bold font-tamil text-slate-900 dark:text-white leading-tight">
                    {card.label}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {card.labelEn}
                  </span>
                </>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-white/60 dark:bg-slate-600/60 flex items-center justify-center text-slate-400 font-bold text-lg font-tamil">
                  ?
                </div>
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
