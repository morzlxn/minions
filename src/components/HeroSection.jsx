import React from 'react';
import { motion } from 'framer-motion';
import { Play, BookOpen, Trophy, Users, Award, BookOpenCheck } from 'lucide-react';
import { playSoundEffect } from '../utils/audio';

export default function HeroSection({ setSection, xp, bananas, soundEnabled }) {
  const stats = [
    { label: "Words in Dict", value: "35+", icon: <BookOpenCheck size={24} className="stat-card-icon" /> },
    { label: "Active Minions", value: "12,840+", icon: <Users size={24} className="stat-card-icon" /> },
    { label: "XP Collected", value: xp > 0 ? `${xp} XP` : "0 XP", icon: <Trophy size={24} className="stat-card-icon" /> },
    { label: "Bananas Eaten", value: bananas > 0 ? `🍌 x${bananas}` : "🍌 x0", icon: <Award size={24} className="stat-card-icon" /> }
  ];

  const handleCTA = (sec) => {
    playSoundEffect('click', soundEnabled);
    setSection(sec);
  };

  return (
    <section className="hero-section">
      {/* Animated Floating elements in Background */}
      <div className="hero-ambient-elements">
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="hero-banana-1"
        >
          🍌
        </motion.div>
        <motion.div 
          animate={{ y: [0, -35, 0], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="hero-banana-2"
        >
          🍌
        </motion.div>
        
        {/* Floating Cartoon Minion Goggles */}
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 0.95, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="hero-goggle-bg"
        >
          👓
        </motion.div>

        {/* Purple/Green Ambient Particles */}
        <div className="purple-particle"></div>
        <div className="green-glow-effect"></div>
      </div>

      <div className="hero-content-wrapper">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-badge"
        >
          🍌 Fan-made Learning Adventure 🍌
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 100 }}
          className="hero-title"
        >
          Learn Minionese Like a <span className="highlight-yellow">Real Minion!</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hero-subtitle"
        >
          Master the language of Bello, Bananas, and Chaos through interactive lessons, quizzes, games, and adventures.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hero-ctas"
        >
          <button onClick={() => handleCTA('roadmap')} className="btn-primary">
            <Play size={18} fill="black" /> Start Learning
          </button>
          <button onClick={() => handleCTA('dictionary')} className="btn-secondary">
            <BookOpen size={18} /> Explore Dictionary
          </button>
          <button onClick={() => handleCTA('quiz')} className="btn-purple">
            <Trophy size={18} /> Take Quiz
          </button>
        </motion.div>

        {/* Statistics Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="stats-grid"
        >
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -8, scale: 1.02 }}
              className="stat-card glass-card"
            >
              <div className="stat-card-icon-container">
                {stat.icon}
              </div>
              <div>
                <h3 className="stat-card-val">{stat.value}</h3>
                <p className="stat-card-lbl">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 2rem 4rem;
          text-align: center;
          overflow: hidden;
          background: radial-gradient(circle at top, rgba(255, 213, 0, 0.08), transparent 60%);
        }
        .hero-content-wrapper {
          max-width: 900px;
          z-index: 10;
        }
        .hero-badge {
          background: rgba(255, 213, 0, 0.15);
          color: var(--text-primary);
          border: 1px solid rgba(255, 213, 0, 0.3);
          padding: 0.5rem 1.2rem;
          border-radius: 50px;
          display: inline-block;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }
        .hero-title {
          font-size: 4rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        .highlight-yellow {
          color: var(--minion-yellow);
          text-shadow: 0 0 15px var(--minion-yellow-glow);
          display: inline-block;
          transform: rotate(-1.5deg);
        }
        .hero-subtitle {
          font-size: 1.3rem;
          color: var(--text-secondary);
          max-width: 700px;
          margin: 0 auto 3rem;
          line-height: 1.6;
        }
        .hero-ctas {
          display: flex;
          justify-content: center;
          gap: 1.2rem;
          flex-wrap: wrap;
          margin-bottom: 4.5rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.5rem;
          width: 100%;
        }
        .stat-card {
          display: flex;
          align-items: center;
          text-align: left;
          gap: 1rem;
          padding: 1.2rem 1.5rem;
          border-radius: 20px;
        }
        .stat-card-icon-container {
          background: rgba(255, 213, 0, 0.2);
          color: var(--text-primary);
          padding: 0.8rem;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-card-icon {
          animation: float 4s infinite ease-in-out;
        }
        .stat-card-val {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .stat-card-lbl {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* Ambient floating background items */
        .hero-banana-1 {
          position: absolute;
          top: 15%;
          left: 10%;
          font-size: 3.5rem;
          pointer-events: none;
          z-index: 1;
        }
        .hero-banana-2 {
          position: absolute;
          bottom: 25%;
          right: 8%;
          font-size: 3.5rem;
          pointer-events: none;
          z-index: 1;
        }
        .hero-goggle-bg {
          position: absolute;
          top: 25%;
          right: 15%;
          font-size: 3.5rem;
          pointer-events: none;
          z-index: 1;
          opacity: 0.25;
        }
        .purple-particle {
          position: absolute;
          top: 40%;
          left: 12%;
          width: 25px;
          height: 25px;
          border-radius: 50%;
          background: var(--evil-purple);
          filter: blur(2px);
          opacity: 0.3;
          animation: float 7s infinite ease-in-out;
        }
        .green-glow-effect {
          position: absolute;
          bottom: 12%;
          left: 20%;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--monster-green);
          filter: blur(15px);
          opacity: 0.25;
          animation: float 5s infinite ease-in-out;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-subtitle {
            font-size: 1.1rem;
            margin-bottom: 2rem;
          }
          .hero-ctas {
            flex-direction: column;
            gap: 0.8rem;
            align-items: stretch;
            max-width: 320px;
            margin: 0 auto 3rem;
          }
          .hero-banana-1, .hero-banana-2, .hero-goggle-bg {
            font-size: 2.2rem;
          }
        }
      `}</style>
    </section>
  );
}
