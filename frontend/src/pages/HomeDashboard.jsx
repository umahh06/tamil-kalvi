import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Coins, CheckCircle, ArrowRight, Sparkles, BookOpen, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { api } from '../services/api';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';

export default function HomeDashboard() {
  const { user } = useAuth();
  const { totalStars, totalTokens, completedLevelsCount } = useProgress();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboard(user?.id || 'default_child')
      .then((data) => setDashboardData(data))
      .catch((e) => console.warn("Failed to load dashboard:", e))
      .finally(() => setLoading(false));
  }, [user?.id, totalStars, totalTokens]);

  const sections = dashboardData?.sections || [
    {
      id: "tamil_letters",
      name: "Tamil Letters",
      name_ta: "தமிழ் எழுத்துக்கள்",
      landscape: "Voice & Pronunciation",
      description: "Master 247 Tamil letters with real-time AI voice recognition, audio guides, and rewards.",
      completed_levels: 0,
      total_levels: 247,
      percentage: 5,
      theme_color: "#6D28D9",
      bg_color: "bg-purple-50 dark:bg-purple-950/30",
      border_color: "border-purple-200 dark:border-purple-800/60",
      icon: "🗣️",
      route: "/letters"
    },
    {
      id: "marutham",
      name: "Marutham",
      name_ta: "மருதம் (வயல் நிலம்)",
      landscape: "Agri & Crops",
      description: "Explore lush paddy fields, domestic farm animals, crops, agricultural puzzles, and fruits.",
      completed_levels: 0,
      total_levels: 30,
      percentage: 0,
      theme_color: "#15803D",
      bg_color: "bg-emerald-50 dark:bg-emerald-950/30",
      border_color: "border-emerald-200 dark:border-emerald-800/60",
      icon: "🌾",
      route: "/section/marutham"
    },
    {
      id: "neithal",
      name: "Neithal",
      name_ta: "நெய்தல் (கடல் நிலம்)",
      landscape: "Sea & Marine Life",
      description: "Discover ocean biodiversity, catamarans, lighthouses, pearls, and coastal heritage.",
      completed_levels: 0,
      total_levels: 30,
      percentage: 0,
      theme_color: "#0369A1",
      bg_color: "bg-sky-50 dark:bg-sky-950/30",
      border_color: "border-sky-200 dark:border-sky-800/60",
      icon: "🌊",
      route: "/section/neithal"
    },
    {
      id: "paalai",
      name: "Paalai",
      name_ta: "பாலை (மணல் நிலம்)",
      landscape: "Desert & Dunes",
      description: "Explore golden dunes, camels, resilient cacti, oases, mirages, and spelling challenges.",
      completed_levels: 0,
      total_levels: 30,
      percentage: 0,
      theme_color: "#B45309",
      bg_color: "bg-amber-50 dark:bg-amber-950/30",
      border_color: "border-amber-200 dark:border-amber-800/60",
      icon: "🏜️",
      route: "/section/paalai"
    }
  ];

  const getAvatarEmoji = (avatar) => {
    switch (avatar) {
      case 'tiger': return '🐯';
      case 'elephant': return '🐘';
      case 'peacock': return '🦚';
      case 'parrot': return '🦜';
      case 'deer': return '🦌';
      default: return '🐯';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-kolam-pattern">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-navy via-blue-900 to-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-elevated relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-8 text-9xl font-tamil font-black">
          தமிழ்
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-4xl sm:text-5xl shadow-inner">
              {getAvatarEmoji(user?.avatar)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
                  வணக்கம்! Welcome!
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1 text-white">
                {user?.name || "Student"}
              </h1>
              <p className="text-sm sm:text-base text-blue-200 font-tamil mt-0.5">
                இன்றைய தமிழ் AI கற்றல் பயணத்தைத் தொடங்குவோம்!
              </p>
            </div>
          </div>

          {/* Quick Resume Button */}
          <Link to={dashboardData?.resume_shortcut?.route || "/letters"}>
            <Button
              variant="gold"
              size="lg"
              icon={<ArrowRight size={20} />}
              className="w-full sm:w-auto shadow-glow-gold"
            >
              தொடர்க (Continue Learning)
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          icon={<Star size={26} className="text-amber-500 fill-amber-500" />}
          iconBg="bg-amber-50 dark:bg-amber-950/40 text-amber-500"
          value={totalStars}
          label="Total Stars"
          labelTa="நட்சத்திரங்கள்"
        />
        <StatCard
          icon={<Coins size={26} className="text-amber-600" />}
          iconBg="bg-amber-50 dark:bg-amber-950/40 text-amber-600"
          value={totalTokens}
          label="Gold Tokens"
          labelTa="தங்க நாணயங்கள்"
        />
        <StatCard
          icon={<CheckCircle size={26} className="text-emerald-600" />}
          iconBg="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
          value={completedLevelsCount}
          label="Levels Completed"
          labelTa="முடித்த நிலைகள்"
        />
        <StatCard
          icon={<Trophy size={26} className="text-purple-600" />}
          iconBg="bg-purple-50 dark:bg-purple-950/40 text-purple-600"
          value={`${dashboardData?.stats?.overall_progress_percentage || 12}%`}
          label="Overall Progress"
          labelTa="ஒட்டுமொத்த வளர்ச்சி"
        />
      </div>

      {/* 4 Large Section Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Learning Sections (கற்றல் பகுதிகள்)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-tamil">
              தமிழ் எழுத்துக்கள் மற்றும் ஐந்திணைகளின் இயற்கைக் கல்வி
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((sec) => (
            <Card
              key={sec.id}
              hover
              className={`p-6 sm:p-8 flex flex-col justify-between border-2 ${sec.border_color} ${sec.bg_color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{sec.icon}</span>
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        {sec.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 font-tamil">
                        {sec.name_ta}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm">
                    {sec.landscape}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {sec.description}
                </p>
              </div>

              <div>
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-1.5">
                    <span>Progress</span>
                    <span>{sec.percentage}%</span>
                  </div>
                  <ProgressBar
                    value={sec.percentage}
                    max={100}
                    height="h-2.5"
                    color={
                      sec.id === 'marutham' ? 'bg-marutham' :
                      sec.id === 'neithal' ? 'bg-neithal' :
                      sec.id === 'paalai' ? 'bg-paalai' : 'bg-letters'
                    }
                  />
                </div>

                {/* Continue CTA */}
                <Link to={sec.route} className="block">
                  <Button
                    variant={
                      sec.id === 'marutham' ? 'marutham' :
                      sec.id === 'neithal' ? 'neithal' :
                      sec.id === 'paalai' ? 'paalai' : 'letters'
                    }
                    size="md"
                    icon={<ArrowRight size={18} />}
                    className="w-full"
                  >
                    பயிற்சியைத் தொடங்குக (Explore)
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Achievements Strip */}
      {dashboardData?.recent_achievements && dashboardData.recent_achievements.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={20} className="text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Achievements (சமீபத்திய சாதனைகள்)
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {dashboardData.recent_achievements.map((ach, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 flex items-center gap-3"
              >
                <span className="text-3xl">{ach.icon}</span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                    {ach.title}
                  </div>
                  <div className="text-[11px] text-amber-800 dark:text-amber-400 font-tamil truncate">
                    {ach.title_ta}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

    </div>
  );
}
