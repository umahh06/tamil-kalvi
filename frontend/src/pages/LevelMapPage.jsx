import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import LevelMap from '../components/games/LevelMap';
import Card from '../components/common/Card';
import { useProgress } from '../context/ProgressContext';

import { maruthamGames } from '../data/maruthamData';
import { neithalGames } from '../data/neithalData';
import { paalaiGames } from '../data/paalaiData';

export default function LevelMapPage() {
  const { sectionId, gameId } = useParams();
  const navigate = useNavigate();
  const { isLevelUnlocked, getLevelStars } = useProgress();

  let allGames = [...maruthamGames, ...neithalGames, ...paalaiGames];
  const game = allGames.find((g) => g.id === gameId);

  if (!game) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold">Game not found</h2>
        <Link to="/" className="text-brand-navy underline mt-4 inline-block">Return Home</Link>
      </div>
    );
  }

  const handleSelectLevel = (level) => {
    navigate(`/section/${sectionId}/game/${gameId}/play?level=${level}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 bg-kolam-pattern min-h-screen">
      
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Link
          to={`/section/${sectionId}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-navy dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Back to {sectionId.toUpperCase()} Games</span>
        </Link>
      </div>

      {/* Game Header Card */}
      <Card className="p-6 sm:p-8 text-center bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/60 border-2">
        <div className="text-5xl mb-3">{game.icon}</div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          {game.title}
        </h1>
        <p className="text-base font-bold font-tamil text-brand-navy dark:text-blue-400 mt-1">
          {game.titleTa}
        </p>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto mt-2">
          {game.description}
        </p>
      </Card>

      {/* 5 Levels Visual Pathway */}
      <LevelMap
        levels={game.levels}
        gameId={game.id}
        isLevelUnlocked={isLevelUnlocked}
        getLevelStars={getLevelStars}
        onSelectLevel={handleSelectLevel}
        themeColor={
          sectionId === 'marutham' ? '#15803D' :
          sectionId === 'neithal' ? '#0369A1' : '#B45309'
        }
      />

    </div>
  );
}
