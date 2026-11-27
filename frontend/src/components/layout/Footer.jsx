import React from 'react';
import { Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      {/* Decorative temple-border line */}
      <div className="temple-border-divider w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white">
                <span className="font-tamil text-xl font-bold text-amber-400">த</span>
              </div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                தமிழ் AI | Tamil AI
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Empowering the next generation to master Tamil letters, pronunciation, and ancient ecological landscapes (Marutham, Neithal, Paalai) through interactive gamification, voice AI, and positive rewards.
            </p>
            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl max-w-md">
              <p className="text-xs font-semibold text-amber-900 dark:text-amber-300 font-tamil">
                "கற்றது கைம்மண் அளவு, கல்லாதது உலகளவு" – ஔவையார்
              </p>
              <p className="text-[11px] text-amber-800/70 dark:text-amber-400/70 mt-0.5">
                "What is learned is a handful of sand; what is unlearned is as vast as the universe." – Avvaiyar
              </p>
            </div>
          </div>

          {/* Quick Sections */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Learning Sections
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/letters" className="hover:text-brand-navy dark:hover:text-blue-400 transition-colors">
                  Tamil Letters (247 எழுத்துக்கள்)
                </Link>
              </li>
              <li>
                <Link to="/section/marutham" className="hover:text-marutham dark:hover:text-emerald-400 transition-colors">
                  Marutham (மருதம் - வயல் & பயிர்கள்)
                </Link>
              </li>
              <li>
                <Link to="/section/neithal" className="hover:text-neithal dark:hover:text-sky-400 transition-colors">
                  Neithal (நெய்தல் - கடல் & மீன்கள்)
                </Link>
              </li>
              <li>
                <Link to="/section/paalai" className="hover:text-paalai dark:hover:text-amber-400 transition-colors">
                  Paalai (பாலை - பாலைவனம் & மணல்)
                </Link>
              </li>
              <li>
                <Link to="/rewards" className="hover:text-brand-gold transition-colors">
                  Rewards & Badges (பரிசுகள்)
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate / CSR / Safety Trust */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Enterprise & CSR
            </h4>
            <div className="space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
                <span>100% Child-Safe: No sensitive data collected</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-amber-500 shrink-0" />
                <span>Standardized for Schools & CSR Education</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/profile"
                  className="inline-block px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold"
                >
                  Parent & Teacher Controls
                </Link>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Tamil AI (தமிழ் AI). Built for children, schools, and global Tamil learners.</p>
          <div className="flex items-center gap-4">
            <span>WCAG 2.1 AA Compliant</span>
            <span>•</span>
            <span>Web Speech API ta-IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
