import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Volume2, Mic, CheckCircle, Trophy, Sparkles, Filter, Search } from 'lucide-react';
import VoicePracticeCard from '../components/letters/VoicePracticeCard';
import LetterGrid from '../components/letters/LetterGrid';
import ProgressBar from '../components/common/ProgressBar';
import Card from '../components/common/Card';
import { ALL_TAMIL_LETTERS } from '../data/tamilLettersData';
import { useProgress } from '../context/ProgressContext';

export default function LettersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { letterProgressMap, recordLetterVerification } = useProgress();

  const [activeCategory, setActiveCategory] = useState('uyir'); // uyir, mei, uyir_mei, aayutham
  const [activeLetter, setActiveLetter] = useState(ALL_TAMIL_LETTERS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle URL param ?letter=id
  useEffect(() => {
    const urlLetterId = searchParams.get('letter');
    if (urlLetterId) {
      const found = ALL_TAMIL_LETTERS.find((l) => l.id === urlLetterId);
      if (found) {
        setActiveLetter(found);
        setActiveCategory(found.category);
      }
    }
  }, [searchParams]);

  // Filter letters by category and search
  const categoryLetters = ALL_TAMIL_LETTERS.filter((l) => l.category === activeCategory);
  const displayedLetters = searchQuery
    ? categoryLetters.filter((l) =>
        l.letter.includes(searchQuery) ||
        l.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.example_word_ta.includes(searchQuery)
      )
    : categoryLetters;

  // Unlocked / Completed helpers
  const isLetterUnlocked = (letterId) => {
    if (letterId === 'uyir_1') return true; // First letter always unlocked
    const record = letterProgressMap[letterId];
    if (record?.status === 'unlocked' || record?.status === 'completed') return true;
    
    // Find prior letter order
    const letter = ALL_TAMIL_LETTERS.find((l) => l.id === letterId);
    if (!letter) return false;
    const prevLetter = ALL_TAMIL_LETTERS.find((l) => l.order === letter.order - 1);
    if (!prevLetter) return true;
    const prevRec = letterProgressMap[prevLetter.id];
    return prevRec?.status === 'completed';
  };

  const isLetterCompleted = (letterId) => {
    return letterProgressMap[letterId]?.status === 'completed';
  };

  // Completed counts
  const totalCompleted = ALL_TAMIL_LETTERS.filter((l) => isLetterCompleted(l.id)).length;
  const totalRemaining = 247 - totalCompleted;
  const progressPercent = Math.round((totalCompleted / 247) * 100);

  // Handle successful voice recognition
  const handleLetterPassed = async (letterId, spokenText, alternatives) => {
    await recordLetterVerification({
      letterId,
      spokenText,
      alternatives
    });
  };

  const handleNextLetter = () => {
    const nextLetter = ALL_TAMIL_LETTERS.find((l) => l.order === activeLetter.order + 1);
    if (nextLetter) {
      setActiveLetter(nextLetter);
      setActiveCategory(nextLetter.category);
      setSearchParams({ letter: nextLetter.id });
    }
  };

  const hasNext = activeLetter.order < 247;

  const categories = [
    { id: 'uyir', name: 'Uyir (உயிரெழுத்துக்கள்)', count: 12, icon: '📜' },
    { id: 'mei', name: 'Mei (மெய்யெழுத்துக்கள்)', count: 18, icon: '🪶' },
    { id: 'uyir_mei', name: 'Uyir-Mei (உயிர்மெய்)', count: 216, icon: '✨' },
    { id: 'aayutham', name: 'Aayutham (ஆயுத எழுத்து)', count: 1, icon: '⚡' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-kolam-pattern">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-letters to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-elevated">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                Voice AI Powered
              </span>
              <span className="text-xs text-purple-200 font-tamil">
                பேசிப் பழகுவோம்
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight mt-1 text-white">
              தமிழ் எழுத்துக்கள் கற்போம்
            </h1>
            <p className="text-sm sm:text-base text-purple-200 mt-1 max-w-xl">
              Master all 247 Tamil letters with real-time speech pronunciation and unlock letters one-by-one!
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
            <div>
              <div className="text-xs text-purple-200 uppercase font-semibold">Completed</div>
              <div className="text-2xl font-black">{totalCompleted} / 247</div>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div>
              <div className="text-xs text-purple-200 uppercase font-semibold">Remaining</div>
              <div className="text-2xl font-black text-amber-300">{totalRemaining}</div>
            </div>
          </div>
        </div>

        {/* Overall Letters Progress Bar */}
        <div className="mt-6 pt-4 border-t border-white/20">
          <div className="flex justify-between items-center text-xs font-semibold text-purple-200 mb-1.5">
            <span>Overall Tamil Script Mastery</span>
            <span>{progressPercent}%</span>
          </div>
          <ProgressBar
            value={totalCompleted}
            max={247}
            height="h-3"
            color="bg-amber-400"
          />
        </div>
      </div>

      {/* Main Focus Area: Focused Voice Practice Card */}
      <div>
        <VoicePracticeCard
          letter={activeLetter}
          isUnlocked={isLetterUnlocked(activeLetter.id)}
          isCompleted={isLetterCompleted(activeLetter.id)}
          onLetterPassed={handleLetterPassed}
          onNextLetter={handleNextLetter}
          hasNextLetter={hasNext}
        />
      </div>

      {/* Category Tabs & 247 Letter Grid Explorer */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Letter Explorer (எழுத்து வரிசை)
            </h3>
            <p className="text-xs text-slate-500 font-tamil">
              திறக்கப்பட்ட எழுத்துக்களைத் தொட்டு உச்சரித்துப் பழகலாம்.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search letter / transliteration..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-letters"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700 pb-4 mb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSearchQuery('');
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-letters text-white shadow-soft'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="opacity-70 text-[11px] font-mono">({cat.count})</span>
              </button>
            );
          })}
        </div>

        {/* Letter Grid */}
        <LetterGrid
          letters={displayedLetters}
          activeLetterId={activeLetter.id}
          onSelectLetter={(l) => {
            setActiveLetter(l);
            setSearchParams({ letter: l.id });
          }}
          isLetterUnlocked={isLetterUnlocked}
          isLetterCompleted={isLetterCompleted}
        />
      </Card>

    </div>
  );
}
