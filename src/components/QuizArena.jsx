import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, HelpCircle, AlertCircle, Heart, Star, Sparkles, RefreshCw, Clock, Sword, User } from 'lucide-react';
import { QUIZZES } from '../data/minioneseData';
import { playSoundEffect, speakMinionWord } from '../utils/audio';

export default function QuizArena({ xp, addXP, addBanana, soundEnabled, triggerConfetti, unlockAchievement }) {
  const [activeQuizType, setActiveQuizType] = useState(null); // 'normal', 'timed', 'boss'
  const [quizState, setQuizState] = useState('lobby'); // 'lobby', 'playing', 'finished'
  
  // Normal / Timed Quiz state variables
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);
  const [earnedBananas, setEarnedBananas] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  // Timed challenge variables
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef(null);

  // Boss Battle variables
  const [bossHealth, setBossHealth] = useState(100);
  const [playerLives, setPlayerLives] = useState(3);
  const [bossStance, setBossStance] = useState('idle'); // 'idle', 'hit', 'attack', 'dead'

  const leaderboardMock = {
    daily: [
      { name: "Bob (KingBob)", xp: 1420, rank: 1, avatar: "👑" },
      { name: "StuartUkulele", xp: 1100, rank: 2, avatar: "🎸" },
      { name: "KevinLeader", xp: 950, rank: 3, avatar: "👓" },
      { name: "BananaMuncher", xp: 820, rank: 4, avatar: "🍌" },
      { name: "You", xp: xp, rank: 5, avatar: "👤" }
    ],
    weekly: [
      { name: "Bob (KingBob)", xp: 7540, rank: 1, avatar: "👑" },
      { name: "GruMinionBoss", xp: 6200, rank: 2, avatar: "👃" },
      { name: "StuartUkulele", xp: 5410, rank: 3, avatar: "🎸" },
      { name: "You", xp: xp, rank: 6, avatar: "👤" }
    ]
  };

  const [leaderboardTab, setLeaderboardTab] = useState('daily');

  // Timed Quiz Clock Effect
  useEffect(() => {
    if (activeQuizType === 'timed' && quizState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            finishQuiz(score, earnedXP, earnedBananas);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeQuizType, quizState, score, earnedXP, earnedBananas]);

  const startNormalQuiz = () => {
    playSoundEffect('click', soundEnabled);
    // Shuffle and pick 5 quizzes
    const shuffled = [...QUIZZES].sort(() => 0.5 - Math.random()).slice(0, 5);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setScore(0);
    setEarnedXP(0);
    setEarnedBananas(0);
    setStreak(0);
    setMaxStreak(0);
    setIsAnswered(false);
    setSelectedAnswer("");
    setActiveQuizType('normal');
    setQuizState('playing');
  };

  const startTimedChallenge = () => {
    playSoundEffect('click', soundEnabled);
    // Shuffle all questions
    const shuffled = [...QUIZZES].sort(() => 0.5 - Math.random());
    setQuestions(shuffled);
    setCurrentIdx(0);
    setScore(0);
    setEarnedXP(0);
    setEarnedBananas(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(30);
    setIsAnswered(false);
    setSelectedAnswer("");
    setActiveQuizType('timed');
    setQuizState('playing');
  };

  const startBossBattle = () => {
    playSoundEffect('powerup', soundEnabled);
    // Pick difficult boss questions
    const shuffled = [...QUIZZES].sort(() => 0.5 - Math.random());
    setQuestions(shuffled);
    setCurrentIdx(0);
    setBossHealth(100);
    setPlayerLives(3);
    setScore(0);
    setEarnedXP(0);
    setEarnedBananas(0);
    setBossStance('idle');
    setIsAnswered(false);
    setSelectedAnswer("");
    setActiveQuizType('boss');
    setQuizState('playing');
  };

  const handleAnswerSubmit = (option) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const correctAns = questions[currentIdx].answer;
    const isCorrect = option === correctAns;

    if (activeQuizType === 'boss') {
      if (isCorrect) {
        // Hit boss
        playSoundEffect('correct', soundEnabled);
        setBossStance('hit');
        setBossHealth(prev => {
          const nextHealth = Math.max(prev - 25, 0);
          if (nextHealth <= 0) {
            setTimeout(() => {
              setBossStance('dead');
              triggerBossWin();
            }, 600);
          } else {
            setTimeout(() => setBossStance('idle'), 1000);
          }
          return nextHealth;
        });
        setScore(prev => prev + 1);
        setEarnedXP(prev => prev + 40);
        setEarnedBananas(prev => prev + 1);
      } else {
        // Boss hits player
        playSoundEffect('wrong', soundEnabled);
        setBossStance('attack');
        setPlayerLives(prev => {
          const nextLives = Math.max(prev - 1, 0);
          if (nextLives === 0) {
            setTimeout(() => triggerBossLoss(), 600);
          } else {
            setTimeout(() => setBossStance('idle'), 1000);
          }
          return nextLives;
        });
      }
    } else {
      // Normal/Timed Quiz
      if (isCorrect) {
        playSoundEffect('correct', soundEnabled);
        setScore(prev => prev + 1);
        const xpGained = questions[currentIdx].xp;
        setEarnedXP(prev => prev + xpGained);
        
        // Every 3 streak grants bonus banana
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
        
        let extraBananas = 0;
        if (nextStreak % 3 === 0) {
          extraBananas = 1;
        }
        setEarnedBananas(prev => prev + extraBananas);

        // Timed challenge adds bonus seconds
        if (activeQuizType === 'timed') {
          setTimeLeft(prev => prev + 5);
        }
      } else {
        playSoundEffect('wrong', soundEnabled);
        setStreak(0);
      }
    }
  };

  const nextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer("");
    
    if (activeQuizType === 'boss') {
      // Keep generating/looping questions if the boss isn't dead
      const nextIdx = (currentIdx + 1) % questions.length;
      setCurrentIdx(nextIdx);
    } else {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx(prev => prev + 1);
      } else {
        finishQuiz(score, earnedXP, earnedBananas);
      }
    }
  };

  const finishQuiz = (finalScore, finalXP, finalBananas) => {
    clearInterval(timerRef.current);
    playSoundEffect('achievement', soundEnabled);
    if (triggerConfetti) triggerConfetti();
    
    // Add rewards to global state
    addXP(finalXP);
    if (finalBananas > 0) addBanana(finalBananas);

    // Achievements checking
    if (maxStreak >= 5) {
      unlockAchievement('quiz_champion');
    }
    
    setQuizState('finished');
  };

  const triggerBossWin = () => {
    const finalXP = 200;
    const finalBananas = 5;
    
    addXP(finalXP);
    addBanana(finalBananas);
    unlockAchievement('purple_legend');
    if (triggerConfetti) triggerConfetti();

    setEarnedXP(finalXP);
    setEarnedBananas(finalBananas);
    setQuizState('finished');
  };

  const triggerBossLoss = () => {
    playSoundEffect('wrong', soundEnabled);
    setQuizState('finished');
  };

  const resetQuizLobby = () => {
    playSoundEffect('click', soundEnabled);
    setQuizState('lobby');
    setActiveQuizType(null);
  };

  return (
    <div className="quiz-arena-container">
      <div className="section-header">
        <h2 className="section-title">Quiz Arena</h2>
        <p className="section-subtitle">
          Test your skills in vocabulary and emergency alerts. Take timed speedruns, or enter the Boss Battle to defeat Evil Purple Minions!
        </p>
      </div>

      {quizState === 'lobby' && (
        <div className="quiz-lobby-layout">
          {/* Modes selection list */}
          <div className="quiz-modes-list">
            {/* Mode 1: Multiple choice standard */}
            <motion.div whileHover={{ y: -5 }} className="quiz-mode-card glass-card">
              <div className="mode-icon-outer yellow-bg">
                <HelpCircle size={28} />
              </div>
              <div className="mode-content">
                <h3>Standard Academy Review</h3>
                <p>A chill, 5-question review to test your vocabulary, categories, and translation. Great for warming up!</p>
                <div className="mode-badge-row">
                  <span>💎 +100 max XP</span>
                  <span>⭐ Standard difficulty</span>
                </div>
                <button onClick={startNormalQuiz} className="btn-primary">Start Review</button>
              </div>
            </motion.div>

            {/* Mode 2: Timed Challenge */}
            <motion.div whileHover={{ y: -5 }} className="quiz-mode-card glass-card">
              <div className="mode-icon-outer blue-bg">
                <Clock size={28} />
              </div>
              <div className="mode-content">
                <h3>Timed Speedrun</h3>
                <p>30 seconds on the clock. Every correct answer adds +5 seconds. Speed through as many words as possible!</p>
                <div className="mode-badge-row">
                  <span>⏱️ 30s base timer</span>
                  <span>🏆 Bonus streak rewards</span>
                </div>
                <button onClick={startTimedChallenge} className="btn-secondary">Start Speedrun</button>
              </div>
            </motion.div>

            {/* Mode 3: Boss Battle */}
            <motion.div whileHover={{ y: -5 }} className="quiz-mode-card glass-card purple-boss-card">
              <div className="mode-icon-outer purple-bg">
                <Sword size={28} />
              </div>
              <div className="mode-content">
                <h3>Boss Battle: PX-41 Mutant</h3>
                <p>Face an untamed, purple metal-chewing minion! Get questions right to deal damage. Get hit if you slip up.</p>
                <div className="mode-badge-row">
                  <span>😈 Evil Mode difficulty</span>
                  <span>🎁 +200 XP & Purple Badge</span>
                </div>
                <button onClick={startBossBattle} className="btn-purple">Fight Boss</button>
              </div>
            </motion.div>
          </div>

          {/* Leaderboard widget */}
          <div className="leaderboard-card glass-card">
            <h3>🏆 Leaderboard</h3>
            <div className="leaderboard-tabs">
              <button 
                onClick={() => setLeaderboardTab('daily')} 
                className={`lead-tab-btn ${leaderboardTab === 'daily' ? 'active' : ''}`}
              >
                Daily
              </button>
              <button 
                onClick={() => setLeaderboardTab('weekly')} 
                className={`lead-tab-btn ${leaderboardTab === 'weekly' ? 'active' : ''}`}
              >
                Weekly
              </button>
            </div>
            
            <div className="leaderboard-entries">
              {leaderboardMock[leaderboardTab].map((entry, idx) => (
                <div key={idx} className={`leaderboard-entry ${entry.name === 'You' ? 'user-highlight' : ''}`}>
                  <span className="entry-rank">{entry.rank}</span>
                  <span className="entry-avatar">{entry.avatar}</span>
                  <span className="entry-name">{entry.name}</span>
                  <span className="entry-xp">{entry.xp} XP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QUIZ INTERACTIVE VIEW */}
      {quizState === 'playing' && (
        <div className="active-quiz-frame glass-card">
          {/* Header information based on type */}
          <div className="quiz-frame-header">
            {activeQuizType === 'normal' && (
              <>
                <span>Question {currentIdx + 1} of {questions.length}</span>
                <span className="streak-tag">Streak: 🌟 {streak}</span>
              </>
            )}

            {activeQuizType === 'timed' && (
              <>
                <span className="timer-count-display red-color">
                  <Clock size={16} /> Time Left: {timeLeft}s
                </span>
                <span>Score: {score}</span>
              </>
            )}

            {activeQuizType === 'boss' && (
              <div className="boss-battle-header">
                {/* Boss Health Bar */}
                <div className="boss-health-bar-container">
                  <div className="boss-name-label">😈 Mutant Evil Stuart (HP: {bossHealth}/100)</div>
                  <div className="boss-bar-outer">
                    <div className="boss-bar-inner" style={{ width: `${bossHealth}%` }}></div>
                  </div>
                </div>

                {/* Player Lives Hearts */}
                <div className="player-lives-container">
                  {[...Array(3)].map((_, i) => (
                    <Heart 
                      key={i} 
                      size={20} 
                      fill={i < playerLives ? "#e74c3c" : "none"} 
                      color="#e74c3c" 
                      className={i < playerLives ? "heart-alive" : "heart-dead"}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Boss visual graphic */}
          {activeQuizType === 'boss' && (
            <div className="boss-graphics-arena">
              <motion.div 
                animate={
                  bossStance === 'hit' ? { x: [-10, 10, -10, 0], scale: 0.95 } :
                  bossStance === 'attack' ? { scale: 1.2, y: -20 } : 
                  bossStance === 'dead' ? { rotate: 90, opacity: 0 } :
                  { y: [0, -10, 0] }
                }
                transition={{ duration: 0.5, repeat: bossStance === 'idle' ? Infinity : 0 }}
                className={`boss-monster-graphic ${bossStance}`}
              >
                😈
                <span className="boss-glow-halo"></span>
              </motion.div>
            </div>
          )}

          {/* Question Text */}
          <div className="question-display-body">
            <h3 className="question-text">{questions[currentIdx]?.question}</h3>
            {questions[currentIdx]?.type === "Audio Recognition" && (
              <button 
                onClick={() => speakMinionWord(questions[currentIdx].answer, null, soundEnabled)} 
                className="speak-btn-bubble margin-auto"
              >
                🔊 Listen Clue Again
              </button>
            )}
          </div>

          {/* Options Grid */}
          <div className="quiz-options-grid">
            {questions[currentIdx]?.options.map((opt, idx) => {
              let btnClass = "";
              if (isAnswered) {
                if (opt === questions[currentIdx].answer) {
                  btnClass = "correct-choice";
                } else if (opt === selectedAnswer) {
                  btnClass = "wrong-choice";
                } else {
                  btnClass = "disabled-choice";
                }
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleAnswerSubmit(opt)}
                  disabled={isAnswered}
                  className={`quiz-option-button ${btnClass} ${selectedAnswer === opt ? 'selected' : ''}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Footer Controls (Next / Results) */}
          {isAnswered && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="quiz-nav-row">
              {activeQuizType === 'boss' && bossHealth <= 0 ? (
                <span className="success-banner">🎉 Boss Defeated! Unbelievable work!</span>
              ) : activeQuizType === 'boss' && playerLives <= 0 ? (
                <span className="error-banner">💀 You fainted! The mutant laughed.</span>
              ) : (
                <button onClick={nextQuestion} className="btn-primary">
                  Next Question <Sparkles size={16} />
                </button>
              )}
            </motion.div>
          )}
        </div>
      )}

      {/* FINISHED SUMMARY SCREEN */}
      {quizState === 'finished' && (
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="quiz-finished-card glass-card">
          <Trophy size={60} className="trophy-victory-icon" />
          
          {activeQuizType === 'boss' && bossHealth <= 0 ? (
            <>
              <h2>Mutant Defeated!</h2>
              <p>You survived the PX-41 onslaught and saved the banana stockpile.</p>
            </>
          ) : activeQuizType === 'boss' && playerLives <= 0 ? (
            <>
              <h2>Defeated by Boss...</h2>
              <p>Stuart mutated form got the better of you. Practice more and try again!</p>
            </>
          ) : (
            <>
              <h2>Quiz Completed!</h2>
              <p>Fantastic job. Your vocabulary is getting ripened!</p>
            </>
          )}

          <div className="results-numbers-summary">
            <div className="result-num-box">
              <span className="lbl">Score</span>
              <span className="val">{score} correct</span>
            </div>
            <div className="result-num-box">
              <span className="lbl">XP Earned</span>
              <span className="val">+{earnedXP} XP</span>
            </div>
            <div className="result-num-box">
              <span className="lbl">Bananas Awarded</span>
              <span className="val">🍌 x{earnedBananas}</span>
            </div>
          </div>

          <div className="finished-buttons-row">
            <button onClick={resetQuizLobby} className="btn-primary">Back to Arena</button>
            {activeQuizType === 'boss' && playerLives <= 0 && (
              <button onClick={startBossBattle} className="btn-purple">Re-challenge Boss</button>
            )}
          </div>
        </motion.div>
      )}

      <style>{`
        .quiz-arena-container {
          padding-bottom: 5rem;
        }
        .quiz-lobby-layout {
          display: grid;
          grid-template-columns: 3fr 1.2fr;
          gap: 2rem;
          align-items: start;
        }
        .quiz-modes-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .quiz-mode-card {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          border-radius: 24px;
        }
        .mode-icon-outer {
          width: 55px;
          height: 55px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--black);
          font-weight: 800;
        }
        .mode-icon-outer.yellow-bg { background-color: var(--minion-yellow); }
        .mode-icon-outer.blue-bg { background-color: var(--overalls-blue); color: var(--white); }
        .mode-icon-outer.purple-bg { background-color: var(--evil-purple); color: var(--white); }
        
        .mode-content {
          flex-grow: 1;
        }
        .mode-content h3 {
          font-size: 1.2rem;
          color: var(--text-primary);
          margin-bottom: 0.3rem;
        }
        .mode-content p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 1rem;
        }
        .mode-badge-row {
          display: flex;
          gap: 1rem;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }
        .purple-boss-card {
          border-left: 5px solid var(--evil-purple);
        }

        /* Leaderboard styling */
        .leaderboard-card {
          padding: 1.5rem;
          border-radius: 20px;
        }
        .leaderboard-card h3 {
          margin-bottom: 1rem;
        }
        .leaderboard-tabs {
          display: flex;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 1.2rem;
        }
        .lead-tab-btn {
          flex: 1;
          padding: 0.4rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }
        .lead-tab-btn.active {
          background-color: var(--minion-yellow);
          color: var(--black);
        }
        .leaderboard-entries {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .leaderboard-entry {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.4rem;
          border-radius: 8px;
          font-size: 0.85rem;
        }
        .entry-rank {
          font-weight: 800;
          color: var(--text-secondary);
          width: 15px;
        }
        .entry-avatar {
          font-size: 1rem;
        }
        .entry-name {
          flex-grow: 1;
          color: var(--text-primary);
        }
        .entry-xp {
          font-weight: 700;
          color: var(--text-secondary);
        }
        .user-highlight {
          background: rgba(255, 213, 0, 0.15);
          border: 1px solid var(--minion-yellow);
          font-weight: 700;
        }

        /* Active playing frame */
        .active-quiz-frame {
          max-width: 650px;
          margin: 0 auto;
          padding: 2.5rem;
          border-radius: 24px;
        }
        .quiz-frame-header {
          display: flex;
          justify-content: space-between;
          font-weight: 700;
          font-size: 0.95rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.8rem;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .timer-count-display {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .red-color { color: #e74c3c; }

        /* Boss Battle Frame */
        .boss-battle-header {
          display: flex;
          flex-direction: column;
          width: 100%;
          gap: 0.6rem;
        }
        .boss-health-bar-container {
          width: 100%;
        }
        .boss-name-label {
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--evil-purple);
          margin-bottom: 0.3rem;
        }
        .boss-bar-outer {
          background: rgba(0,0,0,0.1);
          height: 14px;
          border-radius: 50px;
          overflow: hidden;
        }
        .boss-bar-inner {
          background: linear-gradient(90deg, #A855F7, var(--evil-purple));
          height: 100%;
          transition: var(--transition-smooth);
        }
        .player-lives-container {
          display: flex;
          gap: 0.3rem;
          justify-content: flex-end;
        }
        .heart-alive {
          animation: float 2s infinite ease-in-out;
        }

        .boss-graphics-arena {
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          position: relative;
        }
        .boss-monster-graphic {
          font-size: 3.5rem;
          position: relative;
          cursor: default;
        }
        .boss-glow-halo {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 50%;
          background: var(--evil-purple);
          filter: blur(12px);
          opacity: 0.3;
          z-index: -1;
        }

        .question-display-body {
          text-align: center;
          margin-bottom: 2.2rem;
        }
        .question-text {
          font-family: var(--font-heading);
          font-size: 1.45rem;
          color: var(--text-primary);
          line-height: 1.4;
        }
        .margin-auto {
          margin: 1rem auto 0;
        }
        
        .quiz-options-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.8rem;
          margin-bottom: 2rem;
        }
        .quiz-option-button {
          background: var(--bg-primary);
          border: 1.5px solid var(--border-color);
          padding: 1rem 1.5rem;
          border-radius: 16px;
          font-weight: 700;
          font-size: 1rem;
          color: var(--text-primary);
          cursor: pointer;
          transition: var(--transition-bounce);
          text-align: left;
        }
        .quiz-option-button:hover:not(:disabled) {
          border-color: var(--minion-yellow);
          transform: translateY(-2px);
          background: var(--bg-secondary);
        }
        .quiz-option-button.correct-choice {
          background-color: rgba(46, 204, 113, 0.15);
          border-color: #2ecc71;
          color: #27ae60;
        }
        .quiz-option-button.wrong-choice {
          background-color: rgba(231, 76, 60, 0.15);
          border-color: #e74c3c;
          color: #c0392b;
        }
        .quiz-option-button.disabled-choice {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .quiz-nav-row {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 1rem;
        }
        .success-banner {
          color: #27ae60;
          font-weight: 700;
        }
        .error-banner {
          color: #c0392b;
          font-weight: 700;
        }

        /* Finished card */
        .quiz-finished-card {
          max-width: 500px;
          margin: 0 auto;
          text-align: center;
          padding: 3rem 2rem;
          border-radius: 28px;
        }
        .trophy-victory-icon {
          color: #ffb300;
          animation: float 3s infinite ease-in-out;
          margin-bottom: 1.2rem;
        }
        .quiz-finished-card h2 {
          font-size: 1.8rem;
          margin-bottom: 0.6rem;
        }
        .quiz-finished-card p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .results-numbers-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .result-num-box {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 1rem 0.5rem;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
        }
        .result-num-box .lbl {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 700;
          text-transform: uppercase;
        }
        .result-num-box .val {
          font-size: 1rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-top: 0.3rem;
        }
        .finished-buttons-row {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        @media (max-width: 900px) {
          .quiz-lobby-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
