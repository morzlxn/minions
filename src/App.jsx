import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sun, Moon, Volume2, VolumeX, Trophy, Award, 
  Menu, X, BookOpen, Layers, Target, Gamepad2, 
  Tv, Sparkles, MessageSquare, Compass, ShieldAlert
} from 'lucide-react';

// Import custom sub-components
import HeroSection from './components/HeroSection';
import LearningRoadmap from './components/LearningRoadmap';
import ChaptersList from './components/ChaptersList';
import InteractiveDictionary from './components/InteractiveDictionary';
import QuizArena from './components/QuizArena';
import MiniGamesPortal from './components/MiniGamesPortal';
import MoviePromotion from './components/MoviePromotion';
import AchievementsShowcase from './components/AchievementsShowcase';
import CommunityHub from './components/CommunityHub';

import { playSoundEffect } from './utils/audio';

export default function App() {
  // ----------------------------------------------------
  // GLOBAL STATE CONSTANTS & LOCALSTORAGE PERSISTENCE
  // ----------------------------------------------------
  const [section, setSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('minion_xp');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [bananas, setBananas] = useState(() => {
    const saved = localStorage.getItem('minion_bananas');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('minion_sound');
    return saved !== 'false'; // default is true
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('minion_theme');
    return saved || 'light';
  });

  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    const saved = localStorage.getItem('minion_achievements');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('minion_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('minion_profile');
    return saved ? JSON.parse(saved) : { name: "BobTheCadet", avatar: "🍌" };
  });

  // Sync state to LocalStorage
  useEffect(() => { localStorage.setItem('minion_xp', xp); }, [xp]);
  useEffect(() => { localStorage.setItem('minion_bananas', bananas); }, [bananas]);
  useEffect(() => { localStorage.setItem('minion_sound', soundEnabled); }, [soundEnabled]);
  useEffect(() => { localStorage.setItem('minion_favorites', JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem('minion_achievements', JSON.stringify(unlockedAchievements)); }, [unlockedAchievements]);
  useEffect(() => { localStorage.setItem('minion_profile', JSON.stringify(profile)); }, [profile]);

  // Sync theme to DOM attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('minion_theme', theme);
  }, [theme]);

  // ----------------------------------------------------
  // ACTION DISPATCHERS
  // ----------------------------------------------------
  const addXP = (amount) => {
    setXp(prev => {
      const nextXP = prev + amount;
      
      // Auto-unlock thresholds
      if (nextXP >= 50 && !unlockedAchievements.includes('first_banana')) {
        unlockAchievement('first_banana');
      }
      if (nextXP >= 1500 && !unlockedAchievements.includes('minionese_master')) {
        unlockAchievement('minionese_master');
      }

      return nextXP;
    });
  };

  const addBanana = (amount) => {
    setBananas(prev => prev + amount);
  };

  const toggleFavorite = (word) => {
    setFavorites(prev => {
      let nextFavs;
      if (prev.includes(word)) {
        nextFavs = prev.filter(w => w !== word);
      } else {
        nextFavs = [...prev, word];
        // Unlock Dictionary Explorer achievement
        if (nextFavs.length >= 3 && !unlockedAchievements.includes('dict_explorer')) {
          unlockAchievement('dict_explorer');
        }
      }
      return nextFavs;
    });
  };

  const unlockAchievement = (achId) => {
    if (unlockedAchievements.includes(achId)) return;
    
    setUnlockedAchievements(prev => [...prev, achId]);
    triggerConfetti();
    playSoundEffect('achievement', soundEnabled);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD500', '#6A0DAD', '#39FF14', '#1E88E5', '#FFFFFF']
    });
  };

  const toggleTheme = () => {
    playSoundEffect('click', soundEnabled);
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleNavClick = (sectionName) => {
    playSoundEffect('click', soundEnabled);
    setSection(sectionName);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      {/* Fixed Ambient blur blobs */}
      <div className="ambient-bg">
        <div className="ambient-blob blob-yellow"></div>
        <div className="ambient-blob blob-purple"></div>
        <div className="ambient-blob blob-green"></div>
      </div>

      {/* Floating clouds in background header */}
      <div className="bg-clouds">☁️</div>
      <div className="bg-bananas">🍌</div>
      <div className="bg-purple-mutation">😈</div>

      {/* ----------------------------------------------------
          NAVIGATION BAR
          ---------------------------------------------------- */}
      <nav className="navbar">
        <div onClick={() => handleNavClick('hero')} className="nav-brand">
          <div className="brand-goggles">👀</div>
          <span>Minionese Academy</span>
        </div>

        {/* Desktop Nav Links */}
        <ul className="nav-links">
          <li>
            <span 
              onClick={() => handleNavClick('roadmap')} 
              className={`nav-item ${section === 'roadmap' ? 'active' : ''}`}
            >
              Roadmap
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('chapters')} 
              className={`nav-item ${section === 'chapters' ? 'active' : ''}`}
            >
              Chapters
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('dictionary')} 
              className={`nav-item ${section === 'dictionary' ? 'active' : ''}`}
            >
              Dictionary
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('quiz')} 
              className={`nav-item ${section === 'quiz' ? 'active' : ''}`}
            >
              Quiz Arena
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('games')} 
              className={`nav-item ${section === 'games' ? 'active' : ''}`}
            >
              Games
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('movie')} 
              className={`nav-item ${section === 'movie' ? 'active' : ''}`}
            >
              Movie Promo
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('achievements')} 
              className={`nav-item ${section === 'achievements' ? 'active' : ''}`}
            >
              Trophies
            </span>
          </li>
          <li>
            <span 
              onClick={() => handleNavClick('community')} 
              className={`nav-item ${section === 'community' ? 'active' : ''}`}
            >
              Community
            </span>
          </li>
        </ul>

        {/* Action Controls & Stats */}
        <div className="nav-actions">
          {/* User Scoreboard HUD */}
          <div className="user-panel">
            <div className="stat-item">
              <span className="stat-icon">🍌</span>
              <span>{bananas}</span>
            </div>
            <div className="stat-item">
              <Trophy size={14} className="stat-icon" color="#FFAE00" />
              <span>{xp} XP</span>
            </div>
          </div>

          {/* Audio toggle button */}
          <button 
            onClick={() => setSoundEnabled(prev => !prev)} 
            className="action-btn"
            title={soundEnabled ? "Mute sounds" : "Unmute sounds"}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Theme switcher */}
          <button onClick={toggleTheme} className="action-btn" title="Toggle Theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(prev => !prev)} 
            className="action-btn mobile-menu-btn"
            style={{ display: 'none' }} /* overridden by custom mobile css */
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-card">
          <ul className="drawer-links">
            <li onClick={() => handleNavClick('roadmap')}>🗺️ Roadmap</li>
            <li onClick={() => handleNavClick('chapters')}>📚 Chapters</li>
            <li onClick={() => handleNavClick('dictionary')}>📖 Dictionary</li>
            <li onClick={() => handleNavClick('quiz')}>🏆 Quiz Arena</li>
            <li onClick={() => handleNavClick('games')}>🎮 Mini Games</li>
            <li onClick={() => handleNavClick('movie')}>🎬 Movie Promo</li>
            <li onClick={() => handleNavClick('achievements')}>🎖️ Achievements</li>
            <li onClick={() => handleNavClick('community')}>👥 Community</li>
          </ul>
        </div>
      )}

      {/* ----------------------------------------------------
          MAIN BODY VIEWPORT SWITCHER
          ---------------------------------------------------- */}
      <main className="section-container">
        {section === 'hero' && (
          <HeroSection 
            setSection={setSection} 
            xp={xp} 
            bananas={bananas} 
            soundEnabled={soundEnabled} 
          />
        )}
        
        {section === 'roadmap' && (
          <LearningRoadmap 
            xp={xp} 
            addXP={addXP} 
            addBanana={addBanana} 
            soundEnabled={soundEnabled} 
          />
        )}

        {section === 'chapters' && (
          <ChaptersList 
            addXP={addXP} 
            addBanana={addBanana} 
            soundEnabled={soundEnabled}
            triggerConfetti={triggerConfetti}
          />
        )}

        {section === 'dictionary' && (
          <InteractiveDictionary 
            soundEnabled={soundEnabled}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}

        {section === 'quiz' && (
          <QuizArena 
            xp={xp}
            addXP={addXP}
            addBanana={addBanana}
            soundEnabled={soundEnabled}
            triggerConfetti={triggerConfetti}
            unlockAchievement={unlockAchievement}
          />
        )}

        {section === 'games' && (
          <MiniGamesPortal 
            addXP={addXP}
            addBanana={addBanana}
            soundEnabled={soundEnabled}
            triggerConfetti={triggerConfetti}
          />
        )}

        {section === 'movie' && (
          <MoviePromotion 
            soundEnabled={soundEnabled}
          />
        )}

        {section === 'achievements' && (
          <AchievementsShowcase 
            unlockedList={unlockedAchievements} 
            xp={xp}
          />
        )}

        {section === 'community' && (
          <CommunityHub 
            soundEnabled={soundEnabled}
            addXP={addXP}
            addBanana={addBanana}
            profile={profile}
            setProfile={setProfile}
            triggerConfetti={triggerConfetti}
          />
        )}
      </main>

      {/* ----------------------------------------------------
          FOOTER DISCLAIMERS
          ---------------------------------------------------- */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h3>👀 Minionese Academy</h3>
            <p>
              A premium, interactive language learning platform designed for fans of the cute, banana-loving yellow creatures. Decode roars, expressions, and jokes!
            </p>
          </div>
          <div className="footer-column">
            <h3>🗺️ Learning Resources</h3>
            <ul className="footer-links">
              <li onClick={() => handleNavClick('roadmap')}><a href="#roadmap">Academy Roadmap</a></li>
              <li onClick={() => handleNavClick('dictionary')}><a href="#dictionary">Interactive Dictionary</a></li>
              <li onClick={() => handleNavClick('quiz')}><a href="#quiz">Quiz Arena</a></li>
              <li onClick={() => handleNavClick('games')}><a href="#games">Mini Games Room</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>👥 Student Circles</h3>
            <ul className="footer-links">
              <li onClick={() => handleNavClick('community')}><a href="#community"> Cadets Board</a></li>
              <li onClick={() => handleNavClick('movie')}><a href="#movie">Movie Fan Theories</a></li>
              <li onClick={() => handleNavClick('achievements')}><a href="#achievements">Achievements Wall</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer-text">
            <ShieldAlert size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            <strong>DISCLAIMER:</strong> This is a fan-made educational project inspired by the Minions universe and is not affiliated with, endorsed by, or associated with Illumination Entertainment or Universal Pictures. All trademarks belong to their respective owners.
          </p>
          <p className="copyright">
            © {new Date().getFullYear()} Minionese Academy. Made with 🍌 and Chaos.
          </p>
        </div>
      </footer>

      {/* Extra Mobile Responsive CSS in App scope */}
      <style>{`
        /* Mobile menu display overrides */
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex !important;
          }
          .nav-links {
            display: none !important;
          }
          .mobile-drawer {
            position: absolute;
            top: 60px;
            left: 10px;
            right: 10px;
            z-index: 99;
            border-radius: 16px;
            padding: 1.5rem;
          }
          .drawer-links {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
          }
          .drawer-links li {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--text-primary);
            cursor: pointer;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid var(--border-color);
          }
          .drawer-links li:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </div>
  );
}
