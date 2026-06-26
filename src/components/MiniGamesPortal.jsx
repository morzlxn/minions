import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Star, Sparkles, RefreshCw, Trophy, ArrowRight, Play, RotateCcw } from 'lucide-react';
import { playSoundEffect } from '../utils/audio';

export default function MiniGamesPortal({ addXP, addBanana, soundEnabled, triggerConfetti }) {
  const [activeGame, setActiveGame] = useState(null); // 'catcher', 'memory', 'wheel'
  
  // Game 1: Banana Catcher State
  const canvasRef = useRef(null);
  const [catcherScore, setCatcherScore] = useState(0);
  const [catcherLives, setCatcherLives] = useState(3);
  const [catcherRunning, setCatcherRunning] = useState(false);
  const [catcherFinished, setCatcherFinished] = useState(false);

  // Game 2: Memory Match State
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryFinished, setMemoryFinished] = useState(false);

  // Game 3: Wheel State
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wheelReward, setWheelReward] = useState(null);
  const [spinsLeft, setSpinsLeft] = useState(3);

  // Keyboard references for Catcher Game
  const keysPressed = useRef({});

  // ----------------------------------------------------
  // GAME 1: BANANA CATCHER LOGIC
  // ----------------------------------------------------
  const startCatcher = () => {
    playSoundEffect('click', soundEnabled);
    setCatcherScore(0);
    setCatcherLives(3);
    setCatcherRunning(true);
    setCatcherFinished(false);
  };

  useEffect(() => {
    if (!catcherRunning) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let catcherX = canvas.width / 2 - 40;
    const catcherWidth = 80;
    const catcherHeight = 20;

    let items = []; // {x, y, speed, type: 'banana' | 'toxic'}
    let spawnTimer = 0;

    const handleKeyDown = (e) => { keysPressed.current[e.key] = true; };
    const handleKeyUp = (e) => { keysPressed.current[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Mobile arrow button movement overrides
    const moveCatcher = (dir) => {
      if (dir === 'left') catcherX = Math.max(0, catcherX - 18);
      if (dir === 'right') catcherX = Math.min(canvas.width - catcherWidth, catcherX + 18);
    };
    window.moveCatcherOverride = moveCatcher;

    const updateGame = () => {
      // 1. Move Catcher
      if (keysPressed.current['ArrowLeft'] || keysPressed.current['a'] || keysPressed.current['A']) {
        catcherX = Math.max(0, catcherX - 6);
      }
      if (keysPressed.current['ArrowRight'] || keysPressed.current['d'] || keysPressed.current['D']) {
        catcherX = Math.min(canvas.width - catcherWidth, catcherX + 6);
      }

      // 2. Spawn falling things
      spawnTimer++;
      if (spawnTimer > 40) {
        spawnTimer = 0;
        const isToxic = Math.random() < 0.25;
        items.push({
          x: Math.random() * (canvas.width - 20) + 10,
          y: -20,
          speed: Math.random() * 2.5 + 2,
          type: isToxic ? 'toxic' : 'banana'
        });
      }

      // 3. Move items
      items.forEach((item, index) => {
        item.y += item.speed;

        // Collision Check
        const collides = item.y + 15 >= canvas.height - catcherHeight &&
                         item.x >= catcherX &&
                         item.x <= catcherX + catcherWidth;

        if (collides) {
          if (item.type === 'banana') {
            setCatcherScore(prev => prev + 10);
            playSoundEffect('catch', soundEnabled);
          } else {
            setCatcherLives(prev => {
              const nextLives = prev - 1;
              if (nextLives <= 0) {
                // Game Over
                setCatcherRunning(false);
                setCatcherFinished(true);
                finishCatcherGame(catcherScore + 10); // add final caught points
              } else {
                playSoundEffect('wrong', soundEnabled);
              }
              return nextLives;
            });
          }
          items.splice(index, 1);
        } else if (item.y > canvas.height) {
          // Out of screen
          items.splice(index, 1);
        }
      });
    };

    const drawGame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Catcher (Blue Overall Bucket)
      ctx.fillStyle = '#1E88E5';
      ctx.beginPath();
      ctx.roundRect(catcherX, canvas.height - catcherHeight - 5, catcherWidth, catcherHeight, 10);
      ctx.fill();
      // Draw Yellow Stripe on bucket
      ctx.fillStyle = '#FFD500';
      ctx.fillRect(catcherX + catcherWidth/2 - 15, canvas.height - catcherHeight - 5, 30, 8);
      ctx.fillStyle = '#121212';
      ctx.font = 'bold 10px Arial';
      ctx.fillText('MINION', catcherX + catcherWidth/2 - 20, canvas.height - catcherHeight + 10);

      // Draw Falling items
      items.forEach(item => {
        if (item.type === 'banana') {
          // Draw Banana emoji
          ctx.font = '24px Fredoka';
          ctx.fillText('🍌', item.x - 12, item.y + 10);
        } else {
          // Draw Mutant Apple (Evil Purple particle)
          ctx.font = '24px Fredoka';
          ctx.fillText('👿', item.x - 12, item.y + 10);
        }
      });
    };

    const loop = () => {
      updateGame();
      drawGame();
      if (catcherRunning) {
        animationId = requestAnimationFrame(loop);
      }
    };

    loop();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      delete window.moveCatcherOverride;
    };
  }, [catcherRunning, catcherScore]);

  const finishCatcherGame = (finalScore) => {
    const finalXP = Math.round(finalScore * 0.5);
    const finalBananas = Math.floor(finalScore / 40);
    addXP(finalXP);
    if (finalBananas > 0) addBanana(finalBananas);
    if (triggerConfetti) triggerConfetti();
  };

  // ----------------------------------------------------
  // GAME 2: MEMORY MATCH LOGIC
  // ----------------------------------------------------
  const memoryPairs = [
    { text: "Bello", matchId: 1, type: "minion" },
    { text: "Hello", matchId: 1, type: "english" },
    { text: "Banana", matchId: 2, type: "minion" },
    { text: "Banana", matchId: 2, type: "english" },
    { text: "Gelato", matchId: 3, type: "minion" },
    { text: "Ice Cream", matchId: 3, type: "english" },
    { text: "Poopaye", matchId: 4, type: "minion" },
    { text: "Goodbye", matchId: 4, type: "english" },
    { text: "Tank Yu", matchId: 5, type: "minion" },
    { text: "Thank you", matchId: 5, type: "english" },
    { text: "Baboi", matchId: 6, type: "minion" },
    { text: "Toy", matchId: 6, type: "english" }
  ];

  const startMemoryGame = () => {
    playSoundEffect('click', soundEnabled);
    const shuffled = [...memoryPairs].sort(() => 0.5 - Math.random());
    setCards(shuffled);
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMemoryMoves(0);
    setMemoryFinished(false);
  };

  const handleCardClick = (idx) => {
    if (flippedIndices.length >= 2 || flippedIndices.includes(idx) || matchedPairs.includes(cards[idx].matchId)) {
      return;
    }
    
    playSoundEffect('click', soundEnabled);
    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves(prev => prev + 1);
      const firstCard = cards[nextFlipped[0]];
      const secondCard = cards[nextFlipped[1]];

      if (firstCard.matchId === secondCard.matchId && firstCard.type !== secondCard.type) {
        // Matched!
        setTimeout(() => {
          playSoundEffect('correct', soundEnabled);
          setMatchedPairs(prev => {
            const nextMatched = [...prev, firstCard.matchId];
            if (nextMatched.length === 6) {
              setMemoryFinished(true);
              finishMemoryGame();
            }
            return nextMatched;
          });
          setFlippedIndices([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          playSoundEffect('wrong', soundEnabled);
          setFlippedIndices([]);
        }, 1200);
      }
    }
  };

  const finishMemoryGame = () => {
    const earnedXP = 120;
    const earnedBananas = 3;
    addXP(earnedXP);
    addBanana(earnedBananas);
    if (triggerConfetti) triggerConfetti();
  };

  // ----------------------------------------------------
  // GAME 3: WHEEL OF MINIONESE LOGIC
  // ----------------------------------------------------
  const wheelSlices = [
    { text: "50 XP", xp: 50, bananas: 0, color: "#FFD500" },
    { text: "🍌 x1", xp: 0, bananas: 1, color: "#1E88E5" },
    { text: "100 XP", xp: 100, bananas: 0, color: "#6A0DAD" },
    { text: "🍌 x3", xp: 0, bananas: 3, color: "#39FF14" },
    { text: "Try Again", xp: 5, bananas: 0, color: "#F39C12" },
    { text: "🍌 x10 Jackpot", xp: 0, bananas: 10, color: "#E74C3C" }
  ];

  const spinWheel = () => {
    if (wheelSpinning || spinsLeft <= 0) return;
    
    playSoundEffect('powerup', soundEnabled);
    setWheelSpinning(true);
    setWheelReward(null);
    setSpinsLeft(prev => prev - 1);

    // Pick a random slice
    const sliceCount = wheelSlices.length;
    const chosenIndex = Math.floor(Math.random() * sliceCount);
    
    // Rotation calculations
    const sliceAngle = 360 / sliceCount;
    const extraRotations = 5 * 360; // 5 full spins
    const targetRotation = extraRotations + (360 - (chosenIndex * sliceAngle)) - (sliceAngle / 2);

    setWheelRotation(targetRotation);

    setTimeout(() => {
      setWheelSpinning(false);
      const reward = wheelSlices[chosenIndex];
      setWheelReward(reward);
      
      // Award
      if (reward.xp > 0) addXP(reward.xp);
      if (reward.bananas > 0) addBanana(reward.bananas);

      playSoundEffect('achievement', soundEnabled);
      if (reward.text.includes("Jackpot") && triggerConfetti) {
        triggerConfetti();
      }
    }, 4000); // 4 seconds transition spin
  };

  return (
    <div className="minigames-container">
      <div className="section-header">
        <h2 className="section-title">Mini Games Portal</h2>
        <p className="section-subtitle">
          Take a break from vocabulary scrolls! Play interactive arcade games, challenge your memory speed, and spin the wheel for jackpot rewards.
        </p>
      </div>

      {/* Game Selection Hub */}
      {!activeGame ? (
        <div className="games-hub-grid">
          {/* Game 1: Catcher */}
          <motion.div 
            whileHover={{ y: -6 }} 
            onClick={() => { playSoundEffect('click', soundEnabled); setActiveGame('catcher'); }}
            className="game-hub-card glass-card"
          >
            <span className="game-emoji-large">🍌</span>
            <h3>Banana Catcher</h3>
            <p>Catch falling bananas, dodge purple monster triggers, and earn rewards based on your reflexes!</p>
            <div className="game-launch-btn">Play Game <ArrowRight size={16} /></div>
          </motion.div>

          {/* Game 2: Memory */}
          <motion.div 
            whileHover={{ y: -6 }} 
            onClick={() => { playSoundEffect('click', soundEnabled); setActiveGame('memory'); startMemoryGame(); }}
            className="game-hub-card glass-card"
          >
            <span className="game-emoji-large">🧠</span>
            <h3>Word Memory Match</h3>
            <p>Flip cards to pair Minionese vocabulary with their correct English translations under minimal moves.</p>
            <div className="game-launch-btn">Play Game <ArrowRight size={16} /></div>
          </motion.div>

          {/* Game 3: Wheel */}
          <motion.div 
            whileHover={{ y: -6 }} 
            onClick={() => { playSoundEffect('click', soundEnabled); setActiveGame('wheel'); }}
            className="game-hub-card glass-card"
          >
            <span className="game-emoji-large">🎡</span>
            <h3>Wheel of Minionese</h3>
            <p>Spin the magical wheel of fortune for daily banana jackpots, multiplier scrolls, and massive XP prizes!</p>
            <div className="game-launch-btn">Play Game <ArrowRight size={16} /></div>
          </motion.div>
        </div>
      ) : (
        <div className="game-frame-wrapper glass-card">
          {/* Back button */}
          <button 
            onClick={() => { playSoundEffect('click', soundEnabled); setActiveGame(null); }} 
            className="btn-secondary back-to-hub-btn"
          >
            ← Back to Games Hub
          </button>

          {/* GAME 1: BANANA CATCHER SCREEN */}
          {activeGame === 'catcher' && (
            <div className="catcher-game-arena">
              <h3>🍌 Banana Catcher</h3>
              <p className="game-instructions">Move the bucket left/right using A/D, Left/Right arrow keys, or the on-screen buttons below!</p>
              
              <div className="catcher-hud">
                <span>Score: <strong>{catcherScore}</strong></span>
                <span>Lives: <strong>{Array(catcherLives).fill('❤️').join('')}</strong></span>
              </div>

              {!catcherRunning && !catcherFinished ? (
                <div className="catcher-start-pane">
                  <button onClick={startCatcher} className="btn-primary">
                    <Play fill="black" size={16} /> Start Game
                  </button>
                </div>
              ) : null}

              {catcherFinished ? (
                <div className="catcher-over-pane">
                  <h4>Game Over!</h4>
                  <p>You caught {catcherScore / 10} bananas and earned <strong>+{Math.round(catcherScore * 0.5)} XP</strong> and <strong>🍌 x{Math.floor(catcherScore / 40)}</strong>!</p>
                  <button onClick={startCatcher} className="btn-primary">
                    <RotateCcw size={16} /> Play Again
                  </button>
                </div>
              ) : null}

              <div className="canvas-wrapper">
                <canvas ref={canvasRef} width={400} height={300} className="game-canvas"></canvas>
              </div>

              {catcherRunning && (
                <div className="mobile-controls-row">
                  <button 
                    onTouchStart={() => window.moveCatcherOverride && window.moveCatcherOverride('left')}
                    onClick={() => window.moveCatcherOverride && window.moveCatcherOverride('left')}
                    className="mobile-move-btn"
                  >
                    ◀
                  </button>
                  <button 
                    onTouchStart={() => window.moveCatcherOverride && window.moveCatcherOverride('right')}
                    onClick={() => window.moveCatcherOverride && window.moveCatcherOverride('right')}
                    className="mobile-move-btn"
                  >
                    ▶
                  </button>
                </div>
              )}
            </div>
          )}

          {/* GAME 2: MEMORY MATCH SCREEN */}
          {activeGame === 'memory' && (
            <div className="memory-game-arena">
              <h3>🧠 Word Memory Match</h3>
              <p className="game-instructions">Find matching pairs! Match Minionese words (e.g. Bello) with English (e.g. Hello).</p>
              
              <div className="memory-hud">
                <span>Moves: <strong>{memoryMoves}</strong></span>
                <span>Matches: <strong>{matchedPairs.length} / 6</strong></span>
              </div>

              {memoryFinished ? (
                <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="memory-over-pane">
                  <h4>🎉 You Won!</h4>
                  <p>Completed in {memoryMoves} moves. Awarded <strong>+120 XP</strong> and <strong>🍌 x3</strong>!</p>
                  <button onClick={startMemoryGame} className="btn-primary">
                    <RotateCcw size={16} /> Play Again
                  </button>
                </motion.div>
              ) : (
                <div className="memory-cards-grid">
                  {cards.map((card, idx) => {
                    const isFlipped = flippedIndices.includes(idx);
                    const isMatched = matchedPairs.includes(card.matchId);

                    return (
                      <div 
                        key={idx}
                        onClick={() => handleCardClick(idx)}
                        className={`memory-card-outer ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
                      >
                        <div className="memory-card-inner">
                          <div className="memory-card-front">❓</div>
                          <div className="memory-card-back">{card.text}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* GAME 3: SPIN THE WHEEL SCREEN */}
          {activeGame === 'wheel' && (
            <div className="wheel-game-arena">
              <h3>🎡 Wheel of Minionese</h3>
              <p className="game-instructions">Spin the magic wheel to win extra food or scrolls. Spins remaining: <strong>{spinsLeft}</strong></p>

              <div className="wheel-outer-wrapper">
                <div className="wheel-pointer">▼</div>
                <div 
                  className="wheel-container-circle"
                  style={{ 
                    transform: `rotate(${wheelRotation}deg)`,
                    transition: wheelSpinning ? 'transform 4s cubic-bezier(0.15, 0.85, 0.35, 1)' : 'none'
                  }}
                >
                  {wheelSlices.map((slice, idx) => {
                    const sliceAngle = 360 / wheelSlices.length;
                    return (
                      <div 
                        key={idx} 
                        className="wheel-slice"
                        style={{
                          transform: `rotate(${idx * sliceAngle}deg)`,
                          backgroundColor: slice.color
                        }}
                      >
                        <span className="slice-text">{slice.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="wheel-actions">
                <button 
                  disabled={wheelSpinning || spinsLeft <= 0} 
                  onClick={spinWheel} 
                  className="btn-primary"
                >
                  {wheelSpinning ? "Spinning..." : "SPIN WHEEL"}
                </button>
                {spinsLeft <= 0 && (
                  <button onClick={() => setSpinsLeft(3)} className="btn-secondary">
                    Refill Spins (+10 XP cost or Ad/Faux action)
                  </button>
                )}
              </div>

              {wheelReward && (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="wheel-reward-announcement">
                  <h4>🎁 Congratulations!</h4>
                  <p>You landed on <strong>{wheelReward.text}</strong>! {wheelReward.xp > 0 ? `Earned +${wheelReward.xp} XP` : ''} {wheelReward.bananas > 0 ? `Received 🍌 x${wheelReward.bananas}` : ''}</p>
                </motion.div>
              )}
            </div>
          )}
        </div>
      )}

      <style>{`
        .minigames-container {
          padding-bottom: 5rem;
        }
        .games-hub-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .game-hub-card {
          padding: 2.5rem 2rem;
          border-radius: 24px;
          text-align: center;
          cursor: pointer;
          transition: var(--transition-bounce);
        }
        .game-hub-card:hover {
          transform: translateY(-6px);
          border-color: var(--minion-yellow);
          box-shadow: 0 10px 25px var(--minion-yellow-glow);
        }
        .game-emoji-large {
          font-size: 3.5rem;
          display: block;
          margin-bottom: 1.2rem;
          animation: float 3s infinite ease-in-out;
        }
        .game-hub-card h3 {
          font-size: 1.4rem;
          color: var(--text-primary);
          margin-bottom: 0.8rem;
        }
        .game-hub-card p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.8rem;
        }
        .game-launch-btn {
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--minion-yellow);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.95rem;
          transition: var(--transition-smooth);
        }
        .game-hub-card:hover .game-launch-btn {
          color: var(--text-primary);
          gap: 0.8rem;
        }

        /* Active game container frame */
        .game-frame-wrapper {
          max-width: 700px;
          margin: 0 auto;
          padding: 2rem;
          border-radius: 28px;
          position: relative;
        }
        .back-to-hub-btn {
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          border-radius: 12px;
          margin-bottom: 1.5rem;
        }
        
        .game-instructions {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        /* BANANA CATCHER Canvas layout */
        .catcher-game-arena {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .catcher-hud {
          display: flex;
          justify-content: space-between;
          width: 100%;
          max-width: 400px;
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 0.8rem;
        }
        .canvas-wrapper {
          border: 3px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          background-color: #ecf0f1;
          position: relative;
        }
        [data-theme='dark'] .canvas-wrapper {
          background-color: #2c3e50;
        }
        .game-canvas {
          display: block;
        }
        .catcher-start-pane, .catcher-over-pane {
          position: absolute;
          top: 130px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 5;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid var(--border-color);
          padding: 1.5rem 2rem;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        [data-theme='dark'] .catcher-start-pane, [data-theme='dark'] .catcher-over-pane {
          background: rgba(30, 30, 30, 0.9);
        }
        .catcher-over-pane h4 {
          font-size: 1.4rem;
          color: #e74c3c;
          margin-bottom: 0.5rem;
        }
        .catcher-over-pane p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }
        .mobile-controls-row {
          display: flex;
          gap: 1.5rem;
          margin-top: 1rem;
        }
        .mobile-move-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--minion-yellow);
          color: var(--black);
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }

        /* MEMORY GAME board */
        .memory-game-arena {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .memory-hud {
          display: flex;
          justify-content: space-between;
          width: 100%;
          max-width: 450px;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }
        .memory-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.8rem;
          width: 100%;
          max-width: 480px;
        }
        .memory-card-outer {
          aspect-ratio: 1;
          perspective: 1000px;
          cursor: pointer;
        }
        .memory-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        .memory-card-outer.flipped .memory-card-inner {
          transform: rotateY(180deg);
        }
        .memory-card-outer.matched {
          pointer-events: none;
          opacity: 0.5;
        }
        .memory-card-front, .memory-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0.3rem;
          text-align: center;
        }
        .memory-card-front {
          background-color: var(--minion-yellow);
          color: var(--black);
          border: 2px solid var(--black);
        }
        .memory-card-back {
          background-color: var(--bg-primary);
          border: 2px solid var(--border-color);
          color: var(--text-primary);
          transform: rotateY(180deg);
        }
        .memory-over-pane {
          text-align: center;
          padding: 2rem;
        }
        .memory-over-pane h4 {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }

        /* WHEEL OF FORTUNE styles */
        .wheel-game-arena {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .wheel-outer-wrapper {
          position: relative;
          width: 280px;
          height: 280px;
          margin: 2rem 0;
        }
        .wheel-pointer {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 2.2rem;
          color: #e74c3c;
          z-index: 10;
          filter: drop-shadow(0 2px 5px rgba(0,0,0,0.15));
        }
        .wheel-container-circle {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 6px solid var(--black);
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(0,0,0,0.25);
        }
        .wheel-slice {
          position: absolute;
          width: 50%;
          height: 50%;
          transform-origin: 100% 100%;
          left: 0;
          top: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: polygon(0 0, 100% 0, 100% 100%);
        }
        .slice-text {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.85rem;
          color: var(--white);
          transform: rotate(35deg) translate(30px, -20px);
          white-space: nowrap;
          text-shadow: 0 1px 3px rgba(0,0,0,0.4);
        }
        /* Color mapping text adjustments */
        .wheel-slice:nth-child(even) .slice-text {
          color: var(--black);
          text-shadow: none;
        }
        .wheel-actions {
          margin-bottom: 1.5rem;
        }
        .wheel-reward-announcement {
          text-align: center;
          background: rgba(255, 213, 0, 0.1);
          border: 1.5px dashed var(--minion-yellow);
          padding: 1rem 1.5rem;
          border-radius: 16px;
          margin-top: 1rem;
        }
        .wheel-reward-announcement h4 {
          color: var(--minion-yellow);
          font-size: 1.2rem;
        }

        @media (max-width: 480px) {
          .memory-cards-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
