import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SoundProvider } from './context/SoundContext';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import HomeDashboard from './pages/HomeDashboard';
import SectionPage from './pages/SectionPage';
import LevelMapPage from './pages/LevelMapPage';
import GamePage from './pages/GamePage';
import LettersPage from './pages/LettersPage';
import RewardsDashboard from './pages/RewardsDashboard';
import ProfileSettingsPage from './pages/ProfileSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SoundProvider>
          <ProgressProvider>
            <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
              <ScrollToTop />
              <Navbar />
              
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomeDashboard />} />
                  <Route path="/letters" element={<LettersPage />} />
                  <Route path="/section/:sectionId" element={<SectionPage />} />
                  <Route path="/section/:sectionId/game/:gameId/levels" element={<LevelMapPage />} />
                  <Route path="/section/:sectionId/game/:gameId/play" element={<GamePage />} />
                  <Route path="/rewards" element={<RewardsDashboard />} />
                  <Route path="/profile" element={<ProfileSettingsPage />} />
                  <Route path="*" element={<HomeDashboard />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </ProgressProvider>
        </SoundProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
