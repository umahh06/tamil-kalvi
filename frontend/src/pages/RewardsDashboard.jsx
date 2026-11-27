import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Star, Coins, Trophy, Award, CheckCircle2, Sparkles } from 'lucide-react';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import ProgressRing from '../components/common/ProgressRing';
import BadgeCard from '../components/rewards/BadgeCard';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { api } from '../services/api';

export default function RewardsDashboard() {
  const { user } = useAuth();
  const { totalStars, totalTokens, completedLevelsCount } = useProgress();
  const [rewardsData, setRewardsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getRewards(user?.id || 'default_child')
      .then((data) => setRewardsData(data))
      .catch((e) => console.warn("Failed to load rewards:", e))
      .finally(() => setLoading(false));
  }, [user?.id, totalStars, totalTokens]);

  const chartData = rewardsData?.section_breakdown || [
    { section: "Marutham", section_ta: "மருதம்", completed: 2, total: 30, color: "#15803D" },
    { section: "Neithal", section_ta: "நெய்தல்", completed: 1, total: 30, color: "#0369A1" },
    { section: "Paalai", section_ta: "பாலை", completed: 1, total: 30, color: "#B45309" }
  ];

  const badges = rewardsData?.badges || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-kolam-pattern">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 rounded-3xl p-6 sm:p-10 text-white shadow-elevated">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center text-5xl shadow-inner shrink-0">
              🏆
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider bg-white text-amber-800 px-2.5 py-0.5 rounded-full">
                  Hall of Fame
                </span>
                <span className="text-xs text-amber-100 font-tamil">
                  வெற்றிக் கூடம்
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-1 text-white">
                Rewards & Badges Dashboard
              </h1>
              <p className="text-sm sm:text-base text-amber-100 font-tamil mt-0.5">
                உங்கள் சாதனைகள், நட்சத்திரங்கள் மற்றும் பதக்கங்கள்
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          icon={<Star size={26} className="text-amber-500 fill-amber-500" />}
          iconBg="bg-amber-50 dark:bg-amber-950/40 text-amber-500"
          value={totalStars}
          label="Total Stars"
          labelTa="வென்ற நட்சத்திரங்கள்"
        />
        <StatCard
          icon={<Coins size={26} className="text-amber-600" />}
          iconBg="bg-amber-50 dark:bg-amber-950/40 text-amber-600"
          value={totalTokens}
          label="Gold Tokens"
          labelTa="சேமித்த நாணயங்கள்"
        />
        <StatCard
          icon={<CheckCircle2 size={26} className="text-emerald-600" />}
          iconBg="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
          value={completedLevelsCount}
          label="Completed Levels"
          labelTa="முடித்த நிலைகள்"
        />
        <StatCard
          icon={<Award size={26} className="text-purple-600" />}
          iconBg="bg-purple-50 dark:bg-purple-950/40 text-purple-600"
          value={badges.filter((b) => b.is_unlocked).length}
          label="Badges Unlocked"
          labelTa="பதக்கங்கள்"
        />
      </div>

      {/* Progress Chart & Circular Mastery Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Overall Mastery Ring Card */}
        <Card className="p-6 sm:p-8 flex flex-col items-center justify-center text-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Overall Curriculum Mastery
          </h3>
          <p className="text-xs text-slate-500 font-tamil mb-6">
            ஒட்டுமொத்த கற்றல் முன்னேற்றம்
          </p>

          <ProgressRing
            percentage={rewardsData?.progress_percentage || 15}
            size={160}
            strokeWidth={14}
            color="#1E3A8A"
          >
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                {rewardsData?.progress_percentage || 15}%
              </span>
              <span className="text-[11px] font-bold text-slate-400 uppercase">Mastery</span>
            </div>
          </ProgressRing>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-6 max-w-xs">
            Keep playing games and pronouncing Tamil letters to unlock 100% mastery!
          </p>
        </Card>

        {/* Section Breakdown Bar Chart */}
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Section Levels Completed
          </h3>
          <p className="text-xs text-slate-500 font-tamil mb-6">
            நிலம் சார்ந்த விளையாட்டுகளின் ஒப்பீட்டு வரைபடம்
          </p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="section" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} domain={[0, 30]} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="p-3 bg-slate-900 text-white rounded-xl text-xs shadow-lg font-sans">
                          <div className="font-bold">{data.section} ({data.section_ta})</div>
                          <div className="text-amber-300 mt-1">Completed: {data.completed} / {data.total} levels</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="completed" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>

      {/* Badges Catalog Grid */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Badges & Achievements (பதக்கங்கள்)
          </h2>
          <p className="text-xs text-slate-500 font-tamil">
            விளையாடி புதிய பதக்கங்களைத் திறக்கவும்!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {badges.map((b) => (
            <BadgeCard key={b.id} badge={b} />
          ))}
        </div>
      </div>

    </div>
  );
}
