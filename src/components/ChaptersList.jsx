import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, BookOpen, Star, Sparkles, ChevronDown, CheckCircle2 } from 'lucide-react';
import { CHAPTERS, DICTIONARY } from '../data/minioneseData';
import { playSoundEffect, speakMinionWord } from '../utils/audio';

export default function ChaptersList({ addXP, addBanana, soundEnabled, triggerConfetti }) {
  const [expandedChapter, setExpandedChapter] = useState(null);
  const [chapterProgress, setChapterProgress] = useState({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0
  });
  const [completedChapters, setCompletedChapters] = useState([]);

  // Handle clicking on a chapter card to expand
  const toggleChapter = (id) => {
    playSoundEffect('click', soundEnabled);
    if (expandedChapter === id) {
      setExpandedChapter(null);
    } else {
      setExpandedChapter(id);
    }
  };

  // Mark a word as reviewed/studied inside a chapter
  const studyWord = (wordObj, chId) => {
    speakMinionWord(wordObj.minionese, wordObj.phonetic, soundEnabled);
    
    // Increase progress for this chapter if not already at 100%
    setChapterProgress(prev => {
      const current = prev[chId];
      if (current >= 100) return prev;
      
      const nextProgress = Math.min(current + 20, 100);
      
      // If just reached 100%, trigger completion reward
      if (nextProgress === 100 && !completedChapters.includes(chId)) {
        setTimeout(() => {
          triggerChapterComplete(chId);
        }, 600);
      }
      
      return { ...prev, [chId]: nextProgress };
    });
  };

  const triggerChapterComplete = (chId) => {
    const chapter = CHAPTERS.find(c => c.id === chId);
    if (!chapter) return;
    
    playSoundEffect('achievement', soundEnabled);
    if (triggerConfetti) triggerConfetti();
    
    setCompletedChapters(prev => [...prev, chId]);
    addXP(chapter.xp);
    addBanana(2);
  };

  const getDifficultyColor = (diff) => {
    switch (diff.toLowerCase()) {
      case 'beginner': return '#2ecc71';
      case 'intermediate': return '#3498db';
      case 'advanced': return '#e67e22';
      case 'evil mode': return '#6A0DAD';
      case 'monstrous': return '#39FF14';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div className="chapters-container">
      <div className="section-header">
        <h2 className="section-title">Course Chapters</h2>
        <p className="section-subtitle">
          Unlock achievements and badges as you progress through themed modules. Learn food talk, funny remarks, and monster roars!
        </p>
      </div>

      <div className="chapters-grid">
        {CHAPTERS.map((ch) => {
          const isExpanded = expandedChapter === ch.id;
          const progress = chapterProgress[ch.id];
          const isCompleted = completedChapters.includes(ch.id);
          
          // Gather word dictionary entries for this chapter
          const chapterWords = DICTIONARY.filter(w => ch.words.includes(w.minionese));

          return (
            <motion.div 
              key={ch.id}
              layout
              className={`chapter-card glass-card ${isExpanded ? 'expanded' : ''} ${isCompleted ? 'completed-glow' : ''}`}
            >
              <div onClick={() => toggleChapter(ch.id)} className="chapter-summary">
                <div className="chapter-summary-left">
                  <div className="chapter-num" style={{ color: getDifficultyColor(ch.difficulty) }}>
                    Ch {ch.id}
                  </div>
                  <div>
                    <h3>{ch.title}</h3>
                    <div className="chapter-meta">
                      <span className="diff-badge" style={{ backgroundColor: getDifficultyColor(ch.difficulty) + '22', color: getDifficultyColor(ch.difficulty) }}>
                        {ch.difficulty}
                      </span>
                      <span className="xp-badge"><Star size={12} fill="#ffb300" color="#ffb300" /> +{ch.xp} XP</span>
                    </div>
                  </div>
                </div>

                <div className="chapter-summary-right">
                  <div className="chapter-progress-ring">
                    {isCompleted ? (
                      <CheckCircle2 size={28} className="success-icon" />
                    ) : (
                      <div className="progress-bar-linear-mini">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                        <span className="progress-text">{progress}%</span>
                      </div>
                    )}
                  </div>
                  <motion.div 
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="expand-arrow"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </div>
              </div>

              {/* Expanded Card Details */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="chapter-details"
                  >
                    <p className="chapter-desc">{ch.description}</p>
                    
                    <div className="badge-unlock-info">
                      <Award size={18} className="badge-icon" />
                      <span>Unlocks Badge: <strong>{ch.badge}</strong> (+2 Bananas 🍌)</span>
                    </div>

                    <div className="words-study-section">
                      <h4>Tap words below to listen & study:</h4>
                      <div className="chapter-words-grid">
                        {chapterWords.map((w, idx) => (
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            key={idx}
                            onClick={() => studyWord(w, ch.id)}
                            className="word-button"
                          >
                            <span className="minion-txt">{w.minionese}</span>
                            <span className="eng-txt">{w.english}</span>
                            <span className="speaker-icon">🔊</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {isCompleted ? (
                      <div className="completion-alert">
                        <Sparkles size={16} />
                        <span>Chapter complete! Badge <strong>"{ch.badge}"</strong> unlocked in achievements.</span>
                      </div>
                    ) : (
                      <p className="study-hint-text">
                        💡 Click each vocabulary word above to speak and study it. Complete all 5 to master this chapter!
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        .chapters-container {
          padding-bottom: 5rem;
        }
        .chapters-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-width: 850px;
          margin: 0 auto;
        }
        .chapter-card {
          padding: 0;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .chapter-card.completed-glow {
          border-color: rgba(46, 204, 113, 0.4);
          box-shadow: 0 4px 15px rgba(46, 204, 113, 0.15);
        }
        .chapter-summary {
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          user-select: none;
        }
        .chapter-summary-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .chapter-num {
          font-family: var(--font-heading);
          font-size: 1.4rem;
          font-weight: 800;
          width: 60px;
          height: 60px;
          border-radius: 15px;
          background: rgba(0, 0, 0, 0.03);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        [data-theme='dark'] .chapter-num {
          background: rgba(255, 255, 255, 0.03);
        }
        .chapter-summary-left h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }
        .chapter-meta {
          display: flex;
          gap: 0.8rem;
          margin-top: 0.3rem;
          align-items: center;
        }
        .diff-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.1rem 0.5rem;
          border-radius: 50px;
          text-transform: uppercase;
        }
        .xp-badge {
          font-size: 0.8rem;
          font-weight: 700;
          color: #ffb300;
          display: flex;
          align-items: center;
          gap: 0.2rem;
        }
        .chapter-summary-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .progress-bar-linear-mini {
          width: 120px;
          height: 18px;
          background: rgba(0,0,0,0.06);
          border-radius: 50px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        [data-theme='dark'] .progress-bar-linear-mini {
          background: rgba(255,255,255,0.08);
        }
        .progress-fill {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          background: linear-gradient(90deg, #F0C419, var(--minion-yellow));
          border-radius: 50px;
          transition: var(--transition-smooth);
        }
        .progress-text {
          position: relative;
          z-index: 2;
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--text-primary);
        }
        .success-icon {
          color: #2ecc71;
          filter: drop-shadow(0 0 5px rgba(46,204,113,0.3));
        }
        .expand-arrow {
          color: var(--text-secondary);
        }
        .chapter-details {
          padding: 0 2rem 2rem;
          border-top: 1px solid var(--border-color);
        }
        .chapter-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 1.2rem 0;
        }
        .badge-unlock-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255, 213, 0, 0.08);
          border: 1px solid rgba(255, 213, 0, 0.2);
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }
        .badge-icon {
          color: #f1c40f;
        }
        .words-study-section h4 {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 0.8rem;
        }
        .chapter-words-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 0.8rem;
          margin-bottom: 1.5rem;
        }
        .word-button {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: 14px;
          padding: 0.8rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          transition: var(--transition-bounce);
        }
        .word-button:hover {
          border-color: var(--minion-yellow);
          box-shadow: 0 4px 12px var(--minion-yellow-glow);
        }
        .minion-txt {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .eng-txt {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 0.2rem;
        }
        .speaker-icon {
          font-size: 0.65rem;
          position: absolute;
          top: 6px;
          right: 8px;
          opacity: 0.4;
        }
        .completion-alert {
          background: rgba(46, 204, 113, 0.08);
          border: 1.5px solid rgba(46, 204, 113, 0.2);
          color: #27ae60;
          border-radius: 12px;
          padding: 0.8rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .study-hint-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-style: italic;
          text-align: center;
        }

        @media (max-width: 768px) {
          .chapter-summary {
            padding: 1.2rem 1rem;
          }
          .chapter-num {
            width: 45px;
            height: 45px;
            font-size: 1.1rem;
            border-radius: 10px;
          }
          .chapter-summary-left {
            gap: 0.8rem;
          }
          .chapter-summary-left h3 {
            font-size: 1.05rem;
          }
          .chapter-summary-right {
            gap: 0.8rem;
          }
          .progress-bar-linear-mini {
            width: 80px;
          }
          .chapter-details {
            padding: 0 1rem 1.5rem;
          }
          .chapter-words-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
}
