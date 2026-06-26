import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Clock, Sparkles, AlertTriangle, Send, ThumbsUp, X } from 'lucide-react';
import { MOVIE_PROMO, MOCK_THEORIES } from '../data/minioneseData';
import { playSoundEffect } from '../utils/audio';

export default function MoviePromotion({ soundEnabled }) {
  const [theories, setTheories] = useState([]);
  const [newTheoryAuthor, setNewTheoryAuthor] = useState("");
  const [newTheoryContent, setNewTheoryContent] = useState("");
  
  // Character transformation gallery state
  const [activeTransformation, setActiveTransformation] = useState(null); // 'stuart', 'kevin', 'bob'
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Initialize theories on load
  useEffect(() => {
    setTheories(MOCK_THEORIES);
  }, []);

  // Countdown Timer Calculation
  useEffect(() => {
    const target = new Date("2026-10-31T00:00:00").getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;
      
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }
      
      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleUpvote = (id) => {
    playSoundEffect('click', soundEnabled);
    setTheories(prev => prev.map(t => {
      if (t.id === id) return { ...t, votes: t.votes + 1 };
      return t;
    }));
  };

  const handlePostTheory = (e) => {
    e.preventDefault();
    if (!newTheoryAuthor || !newTheoryContent) return;

    playSoundEffect('correct', soundEnabled);
    const newTheoryObj = {
      id: Date.now(),
      author: newTheoryAuthor,
      content: newTheoryContent,
      votes: 0,
      timestamp: "Just now"
    };

    setTheories(prev => [newTheoryObj, ...prev]);
    setNewTheoryAuthor("");
    setNewTheoryContent("");
  };

  return (
    <div className="movie-promo-container">
      {/* Immersive cinematic background lights */}
      <div className="cinematic-backdrop">
        <div className="ambient-laser purple-laser"></div>
        <div className="ambient-laser green-laser"></div>
      </div>

      <div className="section-header">
        <span className="now-showing-tag">🍿 NOW SHOWING: CINEMATIC EVENT 🍿</span>
        <h2 className="section-title movie-headline">Minions & Monsters</h2>
        <p className="section-subtitle white-color-opacity">
          An epic new adventure where Minions discover mysterious monster powers and face their biggest challenge yet.
        </p>
      </div>

      {/* Main Promo Grid: Poster / Synopsis / Countdown */}
      <div className="movie-promo-hero-grid">
        {/* Left: Movie Poster mockup */}
        <div className="movie-poster-card glass-card">
          <div className="movie-poster-content">
            <span className="poster-emoji-bg">👹</span>
            <div className="poster-goggles-neon">👓</div>
            <h3 className="poster-title">MINIONS</h3>
            <p className="poster-amp">&</p>
            <h4 className="poster-sub">MONSTERS</h4>
            <div className="glowing-neon-rings"></div>
          </div>
          <button onClick={() => { playSoundEffect('powerup', soundEnabled); setIsTrailerOpen(true); }} className="btn-monster trailer-trigger-btn">
            <PlayCircle size={20} /> Watch Teaser Trailer
          </button>
        </div>

        {/* Right: Synopsis & Countdown */}
        <div className="movie-details-side">
          <div className="synopsis-card glass-card">
            <h3>Synopsis</h3>
            <p>{MOVIE_PROMO.synopsis}</p>
          </div>

          <div className="countdown-card glass-card">
            <h3>🎃 Halloween Release Countdown</h3>
            <div className="countdown-grid">
              <div className="time-box">
                <span className="num">{timeLeft.days}</span>
                <span className="lbl">Days</span>
              </div>
              <div className="time-box">
                <span className="num">{timeLeft.hours}</span>
                <span className="lbl">Hours</span>
              </div>
              <div className="time-box">
                <span className="num">{timeLeft.minutes}</span>
                <span className="lbl">Mins</span>
              </div>
              <div className="time-box">
                <span className="num">{timeLeft.seconds}</span>
                <span className="lbl">Secs</span>
              </div>
            </div>
            <p className="countdown-subtext">Countdown to the Monsters expansion updates & comic book release!</p>
          </div>
        </div>
      </div>

      {/* Character Transformations Gallery */}
      <div className="character-transformations-section">
        <h3 className="subsection-title">Character Transformations</h3>
        <p className="subsection-subtitle">Hover or tap cards below to witness PX-41 mutations!</p>

        <div className="character-transform-grid">
          {MOVIE_PROMO.characters.map((char) => {
            const isMutated = activeTransformation === char.name;

            return (
              <div 
                key={char.name}
                onMouseEnter={() => setActiveTransformation(char.name)}
                onMouseLeave={() => setActiveTransformation(null)}
                onClick={() => {
                  playSoundEffect('powerup', soundEnabled);
                  setActiveTransformation(prev => prev === char.name ? null : char.name);
                }}
                className={`transform-card glass-card ${isMutated ? 'mutated-glow' : ''}`}
              >
                <div className="character-card-inner">
                  {/* Image/Emoji area */}
                  <div className="transform-visual-frame" style={{ borderColor: isMutated ? 'var(--monster-green)' : 'var(--minion-yellow)' }}>
                    <motion.div 
                      animate={{ scale: isMutated ? 1.3 : 1, rotate: isMutated ? 15 : 0 }}
                      className="character-avatar-emoji"
                    >
                      {char.name === 'Stuart' ? (isMutated ? '👾' : '👁️') : ''}
                      {char.name === 'Kevin' ? (isMutated ? '😈' : '🦒') : ''}
                      {char.name === 'Bob' ? (isMutated ? '🐲' : '🧸') : ''}
                    </motion.div>
                    
                    {isMutated && (
                      <span className="mutation-lightning">⚡</span>
                    )}
                  </div>

                  <div className="char-info">
                    <h4>{char.name} <span className="role-tag">{char.role}</span></h4>
                    <p className="ability-highlight">Special Power: <strong>{char.ability}</strong></p>
                    
                    <div className="form-description-block">
                      {isMutated ? (
                        <p className="monster-form-desc green-txt">{char.monsterDesc}</p>
                      ) : (
                        <p className="normal-form-desc">{char.normalDesc}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="transform-hint-banner">
                    {isMutated ? "💜 Mutation Active! (Hover/Tap to revert)" : "💚 Hover/Tap to Mutate!"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fan Theories Section */}
      <div className="fan-theories-section glass-card">
        <h3>💡 Minion & Monsters Fan Theories Board</h3>
        <p className="theories-intro">Have ideas about the movie plot or monster mutations? Post them below!</p>

        <form onSubmit={handlePostTheory} className="theory-submission-form">
          <input 
            type="text" 
            placeholder="Your Minion Name (e.g. KevinFan3)..." 
            value={newTheoryAuthor}
            onChange={(e) => setNewTheoryAuthor(e.target.value)}
            className="theory-input author-input"
            required
          />
          <textarea 
            placeholder="Type your theory here (e.g. The magic scrolls are written in banana ink!)..." 
            value={newTheoryContent}
            onChange={(e) => setNewTheoryContent(e.target.value)}
            className="theory-input content-input"
            rows="3"
            required
          />
          <button type="submit" className="btn-primary post-theory-btn">
            Post Theory <Send size={14} />
          </button>
        </form>

        <div className="posted-theories-list">
          {theories.map((theory) => (
            <div key={theory.id} className="theory-post-item">
              <div className="theory-meta">
                <span className="theory-author">👤 {theory.author}</span>
                <span className="theory-time">{theory.timestamp}</span>
              </div>
              <p className="theory-content">"{theory.content}"</p>
              <div className="theory-actions">
                <button onClick={() => handleUpvote(theory.id)} className="theory-vote-btn">
                  <ThumbsUp size={12} /> Upvote ({theory.votes})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TRAILER MODAL OVERLAY */}
      <AnimatePresence>
        {isTrailerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setIsTrailerOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="modal-card glass-card trailer-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setIsTrailerOpen(false)}>
                <X size={20} />
              </button>

              <div className="mock-trailer-body">
                <div className="teaser-warning">🚨 OFFICIAL MOCK TEASER TRAILER 🚨</div>
                <div className="teaser-scene">
                  <span className="clapper-icon">🎬</span>
                  <h3>[ Scene Opens ]</h3>
                  <p>A quiet jungle. Bob is holding Tim the Teddy Bear. Suddenly, Kevin eats a glowing radioactive purple banana and lets out a massive beast roar! Bob sprouts green dragon wings andStuart's ukulele starts shooting green laser fireballs at an army of evil purple mutant files.</p>
                  <h3>[ Text Flashes ]</h3>
                  <h2 className="cinematic-title-pulsing">MORE BANANAS. MORE CHAOS.</h2>
                  <p className="coming-soon-banner">COMNG HALLOWEEN 2026</p>
                </div>
                <button onClick={() => setIsTrailerOpen(false)} className="btn-primary finish-trailer-btn">
                  Wow, Can't Wait!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .movie-promo-container {
          position: relative;
          padding-bottom: 5rem;
        }

        /* Cinematic ambient lights */
        .cinematic-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          overflow: hidden;
        }
        .ambient-laser {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.12;
        }
        .purple-laser {
          top: 10%;
          left: 5%;
          background-color: var(--evil-purple);
        }
        .green-laser {
          bottom: 20%;
          right: 5%;
          background-color: var(--monster-green);
        }

        .movie-headline {
          color: var(--white);
          text-shadow: 0 0 20px var(--evil-purple-glow), 0 0 35px var(--monster-green-glow);
        }
        .white-color-opacity {
          color: var(--text-secondary);
        }

        /* Movie layout grid */
        .movie-promo-hero-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 2.5rem;
          margin-bottom: 4rem;
          align-items: start;
        }

        /* Poster block */
        .movie-poster-card {
          background: rgba(18, 18, 18, 0.8) !important;
          border: 2px solid rgba(106, 13, 173, 0.4);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          border-radius: 24px;
          box-shadow: 0 10px 30px rgba(106, 13, 173, 0.25);
        }
        .movie-poster-content {
          width: 100%;
          aspect-ratio: 0.7;
          background: linear-gradient(135deg, #1A1A1A, #121212);
          border-radius: 16px;
          border: 1px solid rgba(255,255,255,0.05);
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 2rem;
        }
        .poster-emoji-bg {
          font-size: 5rem;
          opacity: 0.25;
          margin-bottom: 1rem;
          animation: float 5s infinite ease-in-out;
        }
        .poster-goggles-neon {
          font-size: 3rem;
          color: var(--minion-yellow);
          text-shadow: 0 0 12px var(--minion-yellow-glow);
          margin-bottom: 1rem;
          border: 3px solid;
          border-radius: 50%;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .poster-title {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          color: var(--minion-yellow);
          letter-spacing: 0.05em;
          text-shadow: 0 0 10px var(--minion-yellow-glow);
          line-height: 1;
        }
        .poster-amp {
          font-size: 1.3rem;
          color: var(--white);
          margin: 0.2rem 0;
        }
        .poster-sub {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          color: var(--monster-green);
          letter-spacing: 0.08em;
          text-shadow: 0 0 12px var(--monster-green-glow);
          line-height: 1;
        }
        .glowing-neon-rings {
          position: absolute;
          width: 150%;
          height: 150%;
          background: radial-gradient(circle, transparent 40%, rgba(57, 255, 20, 0.08) 60%, rgba(106, 13, 173, 0.08) 70%, transparent 80%);
          pointer-events: none;
        }
        .trailer-trigger-btn {
          width: 100%;
          justify-content: center;
        }

        /* Movie details */
        .movie-details-side {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .synopsis-card h3, .countdown-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.8rem;
          color: var(--text-primary);
        }
        .synopsis-card p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Countdown display */
        .countdown-grid {
          display: flex;
          gap: 1rem;
          margin: 1.2rem 0;
        }
        .time-box {
          flex: 1;
          background: rgba(0,0,0,0.04);
          border: 1px solid var(--border-color);
          padding: 0.8rem 0.2rem;
          border-radius: 12px;
          text-align: center;
          display: flex;
          flex-direction: column;
        }
        [data-theme='dark'] .time-box {
          background: rgba(255,255,255,0.03);
        }
        .time-box .num {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--monster-green);
        }
        .time-box .lbl {
          font-size: 0.7rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          font-weight: 700;
        }
        .countdown-subtext {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-style: italic;
        }

        /* Character transforms */
        .character-transformations-section {
          margin: 3.5rem 0;
        }
        .subsection-title {
          font-size: 1.6rem;
          text-align: center;
          margin-bottom: 0.3rem;
        }
        .subsection-subtitle {
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .character-transform-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.8rem;
        }
        .transform-card {
          padding: 1.5rem;
          border-radius: 24px;
          cursor: pointer;
          transition: var(--transition-bounce);
        }
        .transform-card.mutated-glow {
          border-color: rgba(57, 255, 20, 0.4);
          box-shadow: 0 0 20px var(--monster-green-glow);
        }
        .character-card-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          height: 100%;
          justify-content: space-between;
        }
        .transform-visual-frame {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 3px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.2rem;
          position: relative;
          background: rgba(0,0,0,0.02);
          transition: var(--transition-smooth);
        }
        .character-avatar-emoji {
          font-size: 2.5rem;
        }
        .mutation-lightning {
          position: absolute;
          top: -5px;
          right: -5px;
          font-size: 1.1rem;
          background: var(--monster-green);
          color: var(--black);
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          box-shadow: 0 0 8px var(--monster-green-glow);
        }
        .char-info h4 {
          font-size: 1.2rem;
          color: var(--text-primary);
          margin-bottom: 0.4rem;
        }
        .role-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          background: rgba(0,0,0,0.06);
          padding: 0.1rem 0.5rem;
          border-radius: 50px;
        }
        [data-theme='dark'] .role-tag {
          background: rgba(255,255,255,0.06);
        }
        .ability-highlight {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 0.8rem;
        }
        .form-description-block {
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .form-description-block p {
          font-size: 0.85rem;
          line-height: 1.4;
        }
        .green-txt {
          color: #27ae60;
          font-weight: 600;
        }
        .transform-hint-banner {
          margin-top: 1.2rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          border-top: 1px dashed var(--border-color);
          padding-top: 0.6rem;
          width: 100%;
        }

        /* Theories Board */
        .fan-theories-section {
          margin-top: 2rem;
        }
        .theories-intro {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        .theory-submission-form {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          margin-bottom: 2rem;
          background: rgba(0,0,0,0.02);
          padding: 1.2rem;
          border-radius: 16px;
          border: 1px solid var(--border-color);
        }
        [data-theme='dark'] .theory-submission-form {
          background: rgba(255,255,255,0.02);
        }
        .theory-input {
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          padding: 0.7rem 1rem;
          border-radius: 10px;
          outline: none;
          font-size: 0.95rem;
        }
        .theory-input:focus {
          border-color: var(--minion-yellow);
        }
        .post-theory-btn {
          align-self: flex-end;
          gap: 0.4rem;
          font-size: 0.85rem;
          padding: 0.5rem 1.2rem;
        }
        .posted-theories-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .theory-post-item {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
        }
        .theory-post-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .theory-meta {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 0.3rem;
        }
        .theory-content {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.4;
          margin-bottom: 0.4rem;
        }
        .theory-vote-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-weight: 700;
          transition: var(--transition-smooth);
        }
        .theory-vote-btn:hover {
          color: var(--minion-yellow);
        }

        /* Trailer Modal */
        .trailer-modal {
          max-width: 500px;
        }
        .mock-trailer-body {
          text-align: center;
          padding: 1rem 0;
        }
        .teaser-warning {
          font-weight: 800;
          color: var(--evil-purple);
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          margin-bottom: 1.2rem;
        }
        .teaser-scene {
          background: rgba(0,0,0,0.05);
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.8rem;
          border: 1px solid var(--border-color);
        }
        [data-theme='dark'] .teaser-scene {
          background: rgba(255,255,255,0.05);
        }
        .clapper-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.6rem;
        }
        .teaser-scene h3 {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 0.4rem;
          text-transform: uppercase;
        }
        .teaser-scene p {
          font-size: 0.9rem;
          color: var(--text-primary);
          line-height: 1.5;
          margin-bottom: 1.2rem;
        }
        .cinematic-title-pulsing {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--evil-purple);
          text-shadow: 0 0 10px var(--evil-purple-glow);
          animation: float 2s infinite ease-in-out;
        }
        .coming-soon-banner {
          font-weight: 800;
          color: var(--monster-green);
          font-size: 0.85rem;
          margin-top: 0.5rem;
        }
        .finish-trailer-btn {
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .movie-promo-hero-grid {
            grid-template-columns: 1fr;
          }
          .movie-poster-content {
            aspect-ratio: 0.8;
          }
          .countdown-grid {
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
