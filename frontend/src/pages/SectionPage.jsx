import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Star, CheckCircle, Trophy, BookOpen } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import ProgressBar from '../components/common/ProgressBar';
import StarRating from '../components/common/StarRating';
import { useProgress } from '../context/ProgressContext';

import { maruthamInfo, maruthamGames } from '../data/maruthamData';
import { neithalInfo, neithalGames } from '../data/neithalData';
import { paalaiInfo, paalaiGames } from '../data/paalaiData';

export default function SectionPage() {
  const { sectionId } = useParams();
  const { getLevelStars, isLevelUnlocked } = useProgress();

  let info = maruthamInfo;
  let games = maruthamGames;

  if (sectionId === 'neithal') {
    info = neithalInfo;
    games = neithalGames;
  } else if (sectionId === 'paalai') {
    info = paalaiInfo;
    games = paalaiGames;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-kolam-pattern">
      
      {/* Back button */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand-navy dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
          <span>Back to Home (முகப்புக்குத் திரும்பு)</span>
        </Link>
      </div>

      {/* Themed Section Hero */}
      <div
        className="rounded-3xl p-6 sm:p-10 shadow-elevated border-2 transition-all relative overflow-hidden"
        style={{
          backgroundColor: info.surfaceBg,
          borderColor: info.themeColor
        }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center text-5xl shadow-soft shrink-0"
              style={{ backgroundColor: info.lightBg }}
            >
              {info.badgeIcon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: info.themeColor }}
                >
                  {info.landscape}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-tamil">
                  {info.landscapeTa}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
                {info.title}
              </h1>
              <p className="text-lg font-bold font-tamil text-slate-700 dark:text-slate-200">
                {info.titleTa}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mt-1 leading-relaxed">
                {info.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Games Grid */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Games & Challenges (விளையாட்டுகள்)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-tamil">
            ஒவ்வொரு விளையாட்டிலும் 5 நிலைகள் உள்ளன. விளையாடி வெல்லுங்கள்!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, idx) => {
            // Count completed levels & stars
            let completedCount = 0;
            let starsSum = 0;
            for (let l = 1; l <= 5; l++) {
              const stars = getLevelStars(game.id, l);
              if (stars >= 1) {
                completedCount += 1;
                starsSum += stars;
              }
            }

            const percent = Math.round((completedCount / 5) * 100);

            return (
              <Card
                key={game.id}
                hover
                className="p-6 flex flex-col justify-between border-2 border-slate-100 dark:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl p-2 rounded-2xl bg-slate-50 dark:bg-slate-700 shadow-inner">
                        {game.icon}
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                          {game.title}
                        </h3>
                        <p className="text-xs font-semibold text-brand-navy dark:text-blue-400 font-tamil mt-0.5">
                          {game.titleTa}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {game.description}
                  </p>
                </div>

                <div>
                  {/* Progress Stats */}
                  <div className="p-3 bg-slate-50 dark:bg-slate-750 rounded-xl mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">Completed</div>
                      <div className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                        {completedCount} / 5 Levels
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-slate-500 uppercase">Stars</div>
                      <div className="flex items-center gap-1 text-sm font-extrabold text-amber-500">
                        <Star size={14} className="fill-amber-500" />
                        <span>{starsSum} / 15</span>
                      </div>
                    </div>
                  </div>

                  <ProgressBar
                    value={percent}
                    max={100}
                    height="h-2"
                    color={
                      sectionId === 'marutham' ? 'bg-marutham' :
                      sectionId === 'neithal' ? 'bg-neithal' : 'bg-paalai'
                    }
                    className="mb-4"
                  />

                  {/* Play Game Levels Button */}
                  <Link to={`/section/${sectionId}/game/${game.id}/levels`}>
                    <Button
                      variant={
                        sectionId === 'marutham' ? 'marutham' :
                        sectionId === 'neithal' ? 'neithal' : 'paalai'
                      }
                      size="md"
                      icon={<Play size={16} className="fill-current" />}
                      className="w-full"
                    >
                      நிலைகளைத் தேர்வுசெய்க (Select Levels)
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

    </div>
  );
}
