import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Moon, Sun, Award, Star, User, Menu, X, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useProgress } from '../../context/ProgressContext';
import { useSoundSettings } from '../../context/SoundContext';
import TokenCounter from '../common/TokenCounter';

export default function Navbar() {
  const location = useLocation();
  const { user } = useAuth();
  const { totalStars, totalTokens } = useProgress();
  const { soundEnabled, toggleSound, darkMode, toggleDarkMode } = useSoundSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', labelTa: 'முகப்பு' },
    { to: '/letters', label: 'Letters', labelTa: 'எழுத்துக்கள்' },
    { to: '/section/marutham', label: 'Marutham', labelTa: 'மருதம்' },
    { to: '/section/neithal', label: 'Neithal', labelTa: 'நெய்தல்' },
    { to: '/section/paalai', label: 'Paalai', labelTa: 'பாலை' },
    { to: '/rewards', label: 'Rewards', labelTa: 'பரிசுகள்' },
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
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-navy to-blue-700 flex items-center justify-center text-white shadow-soft group-hover:shadow-glow-brand transition-all duration-300">
              <span className="font-tamil text-2xl font-black text-amber-400">த</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-brand-navy dark:text-blue-400">
                  Tamil AI
                </span>
                <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Kids EdTech
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-tamil">
                தமிழ் AI - விளையாட்டுக் கற்றல்
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="block text-[11px] font-normal opacity-80 font-tamil">
                    {link.labelTa}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Counters & Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Stars Counter */}
            <Link
              to="/rewards"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 font-bold text-sm hover:scale-105 transition-transform"
              title="Total Stars Earned"
            >
              <Star size={16} className="text-amber-500 fill-amber-500" />
              <span>{totalStars}</span>
            </Link>

            {/* Tokens Counter */}
            <Link to="/rewards">
              <TokenCounter tokens={totalTokens} />
            </Link>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={soundEnabled ? "Mute sound" : "Enable sound"}
              aria-label="Toggle sound"
            >
              {soundEnabled ? <Volume2 size={20} className="text-emerald-600 dark:text-emerald-400" /> : <VolumeX size={20} className="text-rose-500" />}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>

            {/* Profile Avatar Button */}
            <Link
              to="/profile"
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200/80 dark:border-slate-700"
            >
              <span className="text-2xl leading-none">{getAvatarEmoji(user?.avatar)}</span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 max-w-[90px] truncate">
                {user?.name?.split(' ')[0] || 'Child'}
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleSound}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-3xl">{getAvatarEmoji(user?.avatar)}</span>
              <div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{user?.name}</div>
                <div className="text-xs text-slate-500 font-tamil">மாணவர் சுயவிவரம்</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 font-bold text-xs bg-amber-100 dark:bg-amber-950 text-amber-800 px-2 py-1 rounded-full">
                ⭐ {totalStars}
              </span>
              <span className="flex items-center gap-1 font-bold text-xs bg-amber-100 dark:bg-amber-950 text-amber-800 px-2 py-1 rounded-full">
                🪙 {totalTokens}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm hover:bg-brand-navy hover:text-white transition-colors"
              >
                <div>{link.label}</div>
                <div className="text-xs font-normal opacity-70 font-tamil">{link.labelTa}</div>
              </Link>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-brand-navy dark:text-blue-400"
            >
              Settings & PIN →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
