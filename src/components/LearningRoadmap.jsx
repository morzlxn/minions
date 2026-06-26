import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, PlayCircle, Star, Sparkles, X, ChevronRight, Award } from 'lucide-react';
import { ROADMAP_LEVELS, DICTIONARY } from '../data/minioneseData';
import { playSoundEffect, speakMinionWord } from '../utils/audio';

export default function LearningRoadmap({ xp, addXP, addBanana, soundEnabled }) {
  const [selectedLevel, setSelectedLevel] = useState(null);
  
  // A helper function to determine if a level is unlocked based on user's current XP
  const isLevelUnlocked = (level) => {
    return xp >= level.requiredXP;
  };

  const handleLevelClick = (level) => {
    playSoundEffect('click', soundEnabled);
    setSelectedLevel(level);
  };

  // Get vocabulary items unlocked at this level
  const getUnlockedContent = (levelId) => {
    switch (levelId) {
      case 1:
        return {
          words: DICTIONARY.filter(w => w.category === "Greetings"),
          phrase: "Bello! (Hello!)",
          gameHint: "Try matching the greetings in the Match Game!"
        };
      case 2:
        return {
          words: DICTIONARY.filter(w => w.category === "Food"),
          phrase: "Me want banana! (I want a banana!)",
          gameHint: "Help Stuart catch bananas in the Catcher Game!"
        };
      case 3:
        return {
          words: DICTIONARY.filter(w => w.category === "Numbers" || w.category === "Conversations"),
          phrase: "Poka baboi? (What toy?)",
          gameHint: "Take a numbers challenge in the Quiz Arena!"
        };
      case 4:
        return {
          words: DICTIONARY.filter(w => w.category === "Purple"),
          phrase: "Grrr! Blah! Nom Nom! (Angry purple sounds!)",
          gameHint: "Defeat the mutated Evil Purple Minion Boss Battle!"
        };
      case 5:
        return {
          words: DICTIONARY.filter(w => w.category === "Monster"),
          phrase: "Baaah gloop zilla! (Monster roars and slime!)",
          gameHint: "Evade monsters in the Monster Escape Quiz!"
        };
      case 6:
      default:
        return {
          words: DICTIONARY.filter(w => w.category === "Expressions"),
          phrase: "Tulaliloo ti amo! (I love you!)",
          gameHint: "Earn the ultimate title of Minionese Master!"
        };
    }
  };

  // Render a banana-shaped progress bar for the overall level progress
  const renderBananaProgressBar = () => {
    const maxXP = 1800;
    const progressPercent = Math.min((xp / maxXP) * 100, 100);

    return (
      <div className="banana-progress-container glass-card">
        <div className="progress-details">
          <span>Overall Academy Progress: <strong>{xp} / {maxXP} XP</strong></span>
          <span>{Math.round(progressPercent)}% Mastered</span>
        </div>
        
        {/* Custom banana progress shape */}
        <div className="banana-bar-outer">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="banana-bar-inner"
          >
            <div className="banana-glow"></div>
            <span className="banana-emoji-glow">🍌</span>
          </motion.div>
        </div>
        <p className="banana-hint">Collect XP to ripen your banana and unlock higher levels!</p>
      </div>
    );
  };

  return (
    <div className="roadmap-container">
      <div className="section-header">
        <h2 className="section-title">Academy Roadmap</h2>
        <p className="section-subtitle">
          Climb the hierarchy of minion-hood. Mutate, grow, and master the language of chaos.
        </p>
      </div>

      {renderBananaProgressBar()}

      {/* Visual Roadmap Timeline */}
      <div className="roadmap-path">
        <div className="timeline-line"></div>

        {ROADMAP_LEVELS.map((level, index) => {
          const unlocked = isLevelUnlocked(level);
          const isCurrent = xp >= level.requiredXP && (index === ROADMAP_LEVELS.length - 1 || xp < ROADMAP_LEVELS[index + 1].requiredXP);

          return (
            <motion.div 
              key={level.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`roadmap-node-wrapper ${index % 2 === 0 ? 'left' : 'right'} ${unlocked ? 'unlocked' : 'locked'} ${isCurrent ? 'current' : ''}`}
            >
              <motion.div 
                whileHover={unlocked ? { scale: 1.05 } : {}}
                onClick={() => handleLevelClick(level)}
                className="roadmap-node glass-card"
              >
                <div className="node-badge-circle" style={{ backgroundColor: unlocked ? level.color : '#bdc3c7' }}>
                  {unlocked ? (
                    <span className="node-icon">{level.badge}</span>
                  ) : (
                    <Lock size={18} color="#7f8c8d" />
                  )}
                </div>

                <div className="node-content">
                  <div className="node-header">
                    <h3>{level.name}</h3>
                    {isCurrent && <span className="current-pill">Active</span>}
                  </div>
                  <p className="node-desc">{level.desc}</p>
                  <div className="node-footer">
                    <span className="xp-requirement">
                      {level.requiredXP === 0 ? "Starter Level" : `Unlocks at ${level.requiredXP} XP`}
                    </span>
                    {unlocked ? (
                      <span className="unlock-status-text success"><Unlock size={14} /> Open</span>
                    ) : (
                      <span className="unlock-status-text locked-text"><Lock size={14} /> Locked</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Learning Level Modal */}
      <AnimatePresence>
        {selectedLevel && (() => {
          const unlocked = isLevelUnlocked(selectedLevel);
          const content = getUnlockedContent(selectedLevel.id);

          return (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => setSelectedLevel(null)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                className="modal-card glass-card level-detail-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button className="modal-close" onClick={() => setSelectedLevel(null)}>
                  <X size={20} />
                </button>

                <div className="modal-header-section" style={{ borderBottomColor: selectedLevel.color }}>
                  <div className="modal-level-badge" style={{ backgroundColor: selectedLevel.color }}>
                    {selectedLevel.badge}
                  </div>
                  <div>
                    <h2>{selectedLevel.name}</h2>
                    <p className="level-status">
                      {unlocked ? "🎉 Unlocked & Ready to Study" : `🔒 Locked (Requires ${selectedLevel.requiredXP} XP)`}
                    </p>
                  </div>
                </div>

                <div className="modal-body-section">
                  {unlocked ? (
                    <>
                      <div className="lesson-section">
                        <h4>🗣️ Practice Speaking Key Phrase</h4>
                        <div className="phrase-card">
                          <p className="phrase-text">"{content.phrase}"</p>
                          <button 
                            onClick={() => speakMinionWord(content.phrase.split(" (")[0], null, soundEnabled)} 
                            className="speak-btn-bubble"
                          >
                            🔊 Listen Pronunciation
                          </button>
                        </div>
                      </div>

                      <div className="lesson-section">
                        <h4>📚 Vocabulary Unlocked ({content.words.length} words)</h4>
                        <div className="modal-vocabulary-grid">
                          {content.words.slice(0, 4).map((w, idx) => (
                            <div key={idx} className="vocab-mini-card" onClick={() => speakMinionWord(w.minionese, w.phonetic, soundEnabled)}>
                              <div className="vocab-sound-speaker">🔊</div>
                              <strong>{w.minionese}</strong>
                              <span>{w.english}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="lesson-section hint-box">
                        <Sparkles size={18} className="hint-icon" />
                        <div>
                          <strong>Interactive Suggestion:</strong>
                          <p>{content.gameHint}</p>
                        </div>
                      </div>

                      <div className="modal-action-row">
                        <button 
                          onClick={() => {
                            playSoundEffect('correct', soundEnabled);
                            addXP(25);
                            addBanana(1);
                            setSelectedLevel(null);
                          }} 
                          className="btn-primary"
                        >
                          <Star size={18} fill="black" /> Claim Lesson XP (+25 XP, 🍌)
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="locked-level-view">
                      <Lock size={48} className="lock-icon-large" />
                      <p>
                        This chapter's scrolls are sealed! You currently have <strong>{xp} XP</strong>. 
                        Earn <strong>{selectedLevel.requiredXP - xp} more XP</strong> to unlock these lessons.
                      </p>
                      <button 
                        onClick={() => setSelectedLevel(null)} 
                        className="btn-secondary"
                      >
                        Keep Learning
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <style>{`
        .roadmap-container {
          padding-bottom: 5rem;
        }

        /* Banana Progress Bar */
        .banana-progress-container {
          max-width: 800px;
          margin: 0 auto 4rem;
          padding: 1.5rem;
          border-radius: 20px;
        }
        .progress-details {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          font-size: 1.05rem;
          margin-bottom: 0.8rem;
          color: var(--text-primary);
        }
        .banana-bar-outer {
          position: relative;
          background: rgba(0, 0, 0, 0.08);
          height: 34px;
          border-radius: 50px;
          overflow: visible;
          border: 2px solid var(--border-color);
        }
        .banana-bar-inner {
          position: relative;
          height: 100%;
          background: linear-gradient(90deg, #FFE033, var(--minion-yellow));
          border-radius: 50px;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          min-width: 30px;
        }
        .banana-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(255,255,255,0.4), transparent);
          border-radius: 50px;
        }
        .banana-emoji-glow {
          position: absolute;
          right: -8px;
          font-size: 1.5rem;
          transform: rotate(-15deg);
          animation: float 2s infinite ease-in-out;
        }
        .banana-hint {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-top: 0.6rem;
          text-align: center;
        }

        /* Timeline Roadmap Path */
        .roadmap-path {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 0;
        }
        .timeline-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 6px;
          background: linear-gradient(to bottom, var(--minion-yellow), var(--evil-purple), var(--monster-green));
          transform: translateX(-50%);
          border-radius: 10px;
          opacity: 0.3;
        }
        .roadmap-node-wrapper {
          display: flex;
          width: 100%;
          margin-bottom: 2rem;
          position: relative;
        }
        .roadmap-node-wrapper.left {
          justify-content: flex-start;
          padding-right: 50%;
        }
        .roadmap-node-wrapper.right {
          justify-content: flex-end;
          padding-left: 50%;
        }
        .roadmap-node {
          width: 90%;
          max-width: 360px;
          display: flex;
          gap: 1rem;
          padding: 1.2rem;
          border-radius: 20px;
          cursor: pointer;
          transition: var(--transition-bounce);
        }
        .roadmap-node-wrapper.left .roadmap-node {
          margin-right: 20px;
        }
        .roadmap-node-wrapper.right .roadmap-node {
          margin-left: 20px;
        }
        .roadmap-node-wrapper.current .roadmap-node {
          border: 2.5px solid var(--minion-yellow);
          box-shadow: 0 0 15px var(--minion-yellow-glow);
        }
        .node-badge-circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 3px solid var(--white);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .node-icon {
          font-size: 1.4rem;
        }
        .node-content {
          flex-grow: 1;
        }
        .node-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.3rem;
        }
        .node-header h3 {
          font-size: 1.15rem;
          color: var(--text-primary);
        }
        .current-pill {
          background-color: var(--minion-yellow);
          color: var(--black);
          font-weight: 700;
          font-size: 0.75rem;
          padding: 0.15rem 0.5rem;
          border-radius: 50px;
        }
        .node-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 0.8rem;
        }
        .node-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          font-weight: 700;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
        }
        .xp-requirement {
          color: var(--text-secondary);
        }
        .unlock-status-text {
          display: flex;
          align-items: center;
          gap: 0.2rem;
        }
        .unlock-status-text.success {
          color: #2ecc71;
        }
        .unlock-status-text.locked-text {
          color: #95a5a6;
        }

        /* Modal styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(8px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .modal-card {
          width: 100%;
          max-width: 550px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          background: var(--bg-secondary);
          border-radius: 28px;
          padding: 2.2rem;
        }
        .modal-close {
          position: absolute;
          top: 1.2rem;
          right: 1.2rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.3rem;
          border-radius: 50%;
          transition: var(--transition-smooth);
        }
        .modal-close:hover {
          background-color: var(--border-color);
          color: var(--text-primary);
        }
        .modal-header-section {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          border-bottom: 3px solid;
          padding-bottom: 1.2rem;
          margin-bottom: 1.5rem;
        }
        .modal-level-badge {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          font-size: 1.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid var(--white);
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }
        .level-status {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 600;
        }
        .lesson-section {
          margin-bottom: 1.5rem;
        }
        .lesson-section h4 {
          font-size: 1rem;
          margin-bottom: 0.6rem;
          color: var(--text-primary);
        }
        .phrase-card {
          background: rgba(255, 213, 0, 0.08);
          border: 1.5px dashed var(--minion-yellow);
          padding: 1rem;
          border-radius: 16px;
          text-align: center;
        }
        .phrase-text {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 0.6rem;
        }
        .speak-btn-bubble {
          background: var(--white);
          color: var(--black);
          border: 1.5px solid var(--border-color);
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: var(--transition-bounce);
        }
        .speak-btn-bubble:hover {
          transform: scale(1.05);
          border-color: var(--minion-yellow);
          background: var(--minion-yellow);
        }
        .modal-vocabulary-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.8rem;
        }
        .vocab-mini-card {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 0.8rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          text-align: center;
          position: relative;
          transition: var(--transition-bounce);
        }
        .vocab-mini-card:hover {
          transform: translateY(-2px);
          border-color: var(--minion-yellow);
          box-shadow: 0 4px 10px var(--minion-yellow-glow);
        }
        .vocab-sound-speaker {
          font-size: 0.75rem;
          position: absolute;
          top: 6px;
          right: 8px;
          opacity: 0.5;
        }
        .hint-box {
          background: rgba(57, 255, 20, 0.08);
          border: 1px solid rgba(57, 255, 20, 0.2);
          padding: 0.8rem 1rem;
          border-radius: 14px;
          display: flex;
          gap: 0.8rem;
          align-items: center;
        }
        .hint-icon {
          color: #27ae60;
          flex-shrink: 0;
        }
        .hint-box p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        .modal-action-row {
          margin-top: 1.8rem;
          display: flex;
          justify-content: flex-end;
        }
        .locked-level-view {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 2rem 0;
          gap: 1.2rem;
        }
        .lock-icon-large {
          color: #95a5a6;
          animation: float 4s infinite ease-in-out;
        }

        /* Mobile Timeline Fixes */
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px;
          }
          .roadmap-node-wrapper.left, .roadmap-node-wrapper.right {
            justify-content: flex-start;
            padding-left: 50px;
            padding-right: 0;
          }
          .roadmap-node-wrapper.left .roadmap-node, .roadmap-node-wrapper.right .roadmap-node {
            margin-left: 0;
            width: 100%;
          }
          .modal-vocabulary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
