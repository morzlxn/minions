import React from 'react';
import { motion } from 'framer-motion';
import { Award, Lock, Sparkles, Star } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/minioneseData';

export default function AchievementsShowcase({ unlockedList = [], xp }) {
  // Check if an achievement is unlocked based on list or XP thresholds
  const isUnlocked = (achId) => {
    // If explicitly in unlockedList
    if (unlockedList.includes(achId)) return true;
    
    // Auto-unlocks based on stats
    if (achId === 'first_banana' && xp >= 50) return true;
    if (achId === 'minionese_master' && xp >= 1500) return true;
    
    return false;
  };

  return (
    <div className="achievements-container">
      <div className="section-header">
        <h2 className="section-title">Achievements Showcase</h2>
        <p className="section-subtitle">
          Track your progress and trophies. Unlock badges by studying chapters, scoring perfect quizzes, and defeating boss challenges.
        </p>
      </div>

      <div className="achievements-grid">
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = isUnlocked(ach.id);

          return (
            <motion.div 
              key={ach.id}
              whileHover={unlocked ? { scale: 1.05, y: -5 } : {}}
              className={`achievement-card glass-card ${unlocked ? 'unlocked-badge-card' : 'locked-badge-card'}`}
            >
              <div className="badge-wrapper">
                <div 
                  className="badge-circle-outer"
                  style={{
                    background: unlocked 
                      ? 'radial-gradient(circle, var(--minion-yellow) 0%, #FFAE00 100%)' 
                      : 'rgba(0, 0, 0, 0.05)'
                  }}
                >
                  {unlocked ? (
                    <span className="badge-emoji">{ach.badge}</span>
                  ) : (
                    <Lock size={20} className="lock-icon" />
                  )}
                </div>
                {unlocked && (
                  <span className="glowing-halo-badge"></span>
                )}
              </div>

              <div className="achievement-info">
                <h3>{ach.name}</h3>
                <p>{ach.desc}</p>
                <div className="achievement-status-row">
                  {unlocked ? (
                    <span className="status-badge success-color">
                      <Sparkles size={12} /> Unlocked
                    </span>
                  ) : (
                    <span className="status-badge locked-color">
                      Locked
                    </span>
                  )}
                  {ach.id === 'first_banana' && !unlocked && (
                    <span className="threshold-tip">(Reach 50 XP)</span>
                  )}
                  {ach.id === 'minionese_master' && !unlocked && (
                    <span className="threshold-tip">(Reach 1500 XP - Current: {xp} XP)</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        .achievements-container {
          padding-bottom: 5rem;
        }
        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .achievement-card {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          padding: 1.5rem;
          border-radius: 24px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .unlocked-badge-card {
          border-color: rgba(255, 213, 0, 0.3);
          box-shadow: 0 4px 15px rgba(255, 213, 0, 0.1);
        }
        .locked-badge-card {
          opacity: 0.65;
        }
        .badge-wrapper {
          position: relative;
          flex-shrink: 0;
        }
        .badge-circle-outer {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3.5px solid var(--black);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          z-index: 2;
          position: relative;
        }
        [data-theme='dark'] .badge-circle-outer {
          border-color: var(--white);
        }
        .badge-emoji {
          font-size: 1.8rem;
          animation: float 3s infinite ease-in-out;
        }
        .lock-icon {
          color: #7f8c8d;
        }
        .glowing-halo-badge {
          position: absolute;
          top: 0;
          left: 0;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: var(--minion-yellow);
          filter: blur(12px);
          opacity: 0.35;
          z-index: 1;
        }
        .achievement-info {
          flex-grow: 1;
        }
        .achievement-info h3 {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
        }
        .achievement-info p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 0.5rem;
        }
        .achievement-status-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .status-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 50px;
          display: inline-flex;
          align-items: center;
          gap: 0.2rem;
        }
        .status-badge.success-color {
          background-color: rgba(46, 204, 113, 0.15);
          color: #27ae60;
        }
        .status-badge.locked-color {
          background-color: rgba(0, 0, 0, 0.05);
          color: #7f8c8d;
        }
        [data-theme='dark'] .status-badge.locked-color {
          background-color: rgba(255, 255, 255, 0.08);
        }
        .threshold-tip {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
