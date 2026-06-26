import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Users, Edit3, Heart, PlusCircle, CheckCircle, Award, Image, Send, PlayCircle, X } from 'lucide-react';
import { MOCK_ART } from '../data/minioneseData';
import { playSoundEffect, speakMinionWord } from '../utils/audio';

export default function CommunityHub({ soundEnabled, addXP, addBanana, profile, setProfile, triggerConfetti }) {
  const [boardTab, setBoardTab] = useState('forum'); // 'forum', 'quiz_builder', 'gallery'
  
  // Forum Posts State
  const [posts, setPosts] = useState([
    { id: 1, author: "KevinLeader", role: "Elite Mischief Maker", content: "Don't forget! The phrase for fire is 'Bee do bee do'. Use it when playing the boss challenge!", likes: 14, likedByUser: false, comments: 3 },
    { id: 2, author: "BobKing", role: "Banana Enthusiast", content: "Tulaliloo ti amo! Spread love and eat gelato today my friends! 🍦❤️", likes: 32, likedByUser: false, comments: 5 },
    { id: 3, author: "StuartUkulele", role: "Rockstar", content: "Who else thinks the Purple Minions should have their own metal band in the new movie?", likes: 21, likedByUser: false, comments: 2 }
  ]);
  const [newPostContent, setNewPostContent] = useState("");

  // Custom Quiz Builder State
  const [customQuizzes, setCustomQuizzes] = useState([]);
  const [customQ, setCustomQ] = useState("");
  const [customOpt1, setCustomOpt1] = useState("");
  const [customOpt2, setCustomOpt2] = useState("");
  const [customOpt3, setCustomOpt3] = useState("");
  const [customOpt4, setCustomOpt4] = useState("");
  const [customAns, setCustomAns] = useState("");
  const [activePlayQuiz, setActivePlayQuiz] = useState(null);
  const [playAnswerSelected, setPlayAnswerSelected] = useState(null);
  const [playAnswered, setPlayAnswered] = useState(false);

  // Fan Art Gallery State
  const [artList, setArtList] = useState([]);
  const [newArtTitle, setNewArtTitle] = useState("");
  const [newArtArtist, setNewArtArtist] = useState("");
  const [newArtUrl, setNewArtUrl] = useState("");
  
  // Profile Editor Modal State
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [tempName, setTempName] = useState("");
  const [tempAvatar, setTempAvatar] = useState("");

  // Daily Challenge state
  const [challenges, setChallenges] = useState([
    { id: 1, task: "Mark 3 words as favorite", done: false, xp: 20 },
    { id: 2, task: "Practice Chapter 1 words", done: false, xp: 20 },
    { id: 3, task: "Play memory match once", done: false, xp: 20 }
  ]);

  useEffect(() => {
    setArtList(MOCK_ART);
    setTempName(profile.name);
    setTempAvatar(profile.avatar);
  }, [profile]);

  const toggleChallenge = (id) => {
    playSoundEffect('click', soundEnabled);
    setChallenges(prev => prev.map(c => {
      if (c.id === id) {
        if (!c.done) {
          addXP(c.xp);
          if (triggerConfetti) triggerConfetti();
        }
        return { ...c, done: !c.done };
      }
      return c;
    }));
  };

  const handleLikePost = (id) => {
    playSoundEffect('click', soundEnabled);
    setPosts(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          likes: p.likedByUser ? p.likes - 1 : p.likes + 1,
          likedByUser: !p.likedByUser
        };
      }
      return p;
    }));
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    playSoundEffect('correct', soundEnabled);
    const newPost = {
      id: Date.now(),
      author: profile.name,
      role: "Academy Student",
      content: newPostContent,
      likes: 0,
      likedByUser: false,
      comments: 0
    };
    setPosts(prev => [newPost, ...prev]);
    setNewPostContent("");
    addXP(10); // Reward for contributing
  };

  const handleAddArt = (e) => {
    e.preventDefault();
    if (!newArtTitle || !newArtUrl) return;

    playSoundEffect('correct', soundEnabled);
    const newArtObj = {
      id: Date.now(),
      title: newArtTitle,
      artist: newArtArtist || profile.name,
      likes: 1,
      img: newArtUrl
    };
    setArtList(prev => [newArtObj, ...prev]);
    setNewArtTitle("");
    setNewArtArtist("");
    setNewArtUrl("");
    addXP(15);
  };

  const handleLikeArt = (id) => {
    playSoundEffect('click', soundEnabled);
    setArtList(prev => prev.map(art => {
      if (art.id === id) return { ...art, likes: art.likes + 1 };
      return art;
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    playSoundEffect('correct', soundEnabled);
    setProfile({
      name: tempName || "BobTheStudent",
      avatar: tempAvatar || "🍌"
    });
    setEditProfileOpen(false);
  };

  // Custom Quiz Creation
  const handleCreateQuiz = (e) => {
    e.preventDefault();
    if (!customQ || !customOpt1 || !customOpt2 || !customAns) return;

    playSoundEffect('correct', soundEnabled);
    const options = [customOpt1, customOpt2];
    if (customOpt3) options.push(customOpt3);
    if (customOpt4) options.push(customOpt4);

    const newQuiz = {
      id: Date.now(),
      author: profile.name,
      question: customQ,
      options: options,
      answer: customAns
    };

    setCustomQuizzes(prev => [...prev, newQuiz]);
    setCustomQ("");
    setCustomOpt1("");
    setCustomOpt2("");
    setCustomOpt3("");
    setCustomOpt4("");
    setCustomAns("");
    addXP(30);
  };

  const handlePlayCustomQuiz = (quiz) => {
    playSoundEffect('click', soundEnabled);
    setActivePlayQuiz(quiz);
    setPlayAnswerSelected(null);
    setPlayAnswered(false);
  };

  const handlePlaySubmit = (opt) => {
    if (playAnswered) return;
    setPlayAnswerSelected(opt);
    setPlayAnswered(true);
    
    if (opt === activePlayQuiz.answer) {
      playSoundEffect('correct', soundEnabled);
      addXP(15);
      if (triggerConfetti) triggerConfetti();
    } else {
      playSoundEffect('wrong', soundEnabled);
    }
  };

  return (
    <div className="community-container">
      <div className="section-header">
        <h2 className="section-title">Community Square</h2>
        <p className="section-subtitle">
          Connect with other learners. Share your scoreboards, design custom trivia reviews, check daily goals, and view beautiful fan art.
        </p>
      </div>

      <div className="community-layout">
        {/* Left Side: Profile Card & Daily Challenges */}
        <div className="community-sidebar">
          {/* Profile Card */}
          <div className="profile-card glass-card">
            <div className="profile-avatar-large">{profile.avatar}</div>
            <h3>{profile.name}</h3>
            <p className="profile-role">Minionese Academy Cadet</p>
            <button onClick={() => setEditProfileOpen(true)} className="btn-secondary edit-profile-btn">
              <Edit3 size={14} /> Edit Profile
            </button>
          </div>

          {/* Daily Challenges */}
          <div className="challenges-card glass-card">
            <h3>⚡ Daily Challenges</h3>
            <div className="challenge-list">
              {challenges.map((c) => (
                <div key={c.id} className="challenge-item">
                  <input 
                    type="checkbox" 
                    id={`ch-${c.id}`} 
                    checked={c.done}
                    onChange={() => toggleChallenge(c.id)}
                    className="challenge-checkbox"
                  />
                  <label htmlFor={`ch-${c.id}`} className={c.done ? 'strikethrough' : ''}>
                    {c.task} <span className="challenge-reward">+{c.xp} XP</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Tabbed Forums / Quiz Builder / Fan Art */}
        <div className="community-main">
          {/* Tab Navigation */}
          <div className="community-tabs glass-card">
            <button onClick={() => { playSoundEffect('click', soundEnabled); setBoardTab('forum'); }} className={`comm-tab-btn ${boardTab === 'forum' ? 'active' : ''}`}>
              <MessageSquare size={16} /> Forum Posts
            </button>
            <button onClick={() => { playSoundEffect('click', soundEnabled); setBoardTab('quiz_builder'); }} className={`comm-tab-btn ${boardTab === 'quiz_builder' ? 'active' : ''}`}>
              <PlusCircle size={16} /> Quiz Builder
            </button>
            <button onClick={() => { playSoundEffect('click', soundEnabled); setBoardTab('gallery'); }} className={`comm-tab-btn ${boardTab === 'gallery' ? 'active' : ''}`}>
              <Image size={16} /> Fan Art Gallery
            </button>
          </div>

          {/* TAB 1: FORUM BOARD */}
          {boardTab === 'forum' && (
            <div className="forum-board">
              <form onSubmit={handleCreatePost} className="new-post-form glass-card">
                <textarea 
                  placeholder="Share a tip, joke, or achievement with the class..." 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  rows="2"
                  className="post-textarea"
                  required
                />
                <button type="submit" className="btn-primary submit-post-btn">
                  Publish Post <Send size={12} />
                </button>
              </form>

              <div className="posts-feed">
                {posts.map((post) => (
                  <div key={post.id} className="post-card glass-card">
                    <div className="post-header">
                      <div className="post-author-details">
                        <span className="author-icon">👤</span>
                        <div>
                          <span className="author-name">{post.author}</span>
                          <span className="author-role">{post.role}</span>
                        </div>
                      </div>
                    </div>
                    <p className="post-body">"{post.content}"</p>
                    <div className="post-footer">
                      <button 
                        onClick={() => handleLikePost(post.id)} 
                        className={`like-post-btn ${post.likedByUser ? 'liked' : ''}`}
                      >
                        <Heart size={14} fill={post.likedByUser ? "currentColor" : "none"} /> 
                        Like ({post.likes})
                      </button>
                      <span className="comment-tag">💬 {post.comments} comments</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CUSTOM QUIZ BUILDER */}
          {boardTab === 'quiz_builder' && (
            <div className="quiz-builder-pane">
              <form onSubmit={handleCreateQuiz} className="quiz-builder-form glass-card">
                <h3>🛠️ Design a Custom Quiz Question</h3>
                <p className="form-tip">Earn +30 XP for submitting! Build a question for your friends to practice.</p>
                
                <div className="builder-input-group">
                  <label>Question text:</label>
                  <input type="text" placeholder="e.g. What does 'Baboi' mean?" value={customQ} onChange={e => setCustomQ(e.target.value)} required />
                </div>

                <div className="options-input-grid">
                  <div>
                    <label>Option A (Required):</label>
                    <input type="text" placeholder="Option A" value={customOpt1} onChange={e => setCustomOpt1(e.target.value)} required />
                  </div>
                  <div>
                    <label>Option B (Required):</label>
                    <input type="text" placeholder="Option B" value={customOpt2} onChange={e => setCustomOpt2(e.target.value)} required />
                  </div>
                  <div>
                    <label>Option C (Optional):</label>
                    <input type="text" placeholder="Option C" value={customOpt3} onChange={e => setCustomOpt3(e.target.value)} />
                  </div>
                  <div>
                    <label>Option D (Optional):</label>
                    <input type="text" placeholder="Option D" value={customOpt4} onChange={e => setCustomOpt4(e.target.value)} />
                  </div>
                </div>

                <div className="builder-input-group">
                  <label>Correct Answer (Must match options exactly):</label>
                  <input type="text" placeholder="e.g. Toy" value={customAns} onChange={e => setCustomAns(e.target.value)} required />
                </div>

                <button type="submit" className="btn-primary build-btn">
                  Publish Question
                </button>
              </form>

              {/* Created custom quizzes board */}
              <div className="created-quizzes-show">
                <h3>Custom Trivia Board ({customQuizzes.length} Questions)</h3>
                {customQuizzes.length === 0 ? (
                  <p className="no-quizzes-tip">No custom questions created yet. Build one above to see it live!</p>
                ) : (
                  <div className="custom-quizzes-grid">
                    {customQuizzes.map((quiz) => (
                      <div key={quiz.id} className="custom-quiz-card glass-card">
                        <div>
                          <span className="quiz-creator-badge">By: {quiz.author}</span>
                          <h4>{quiz.question}</h4>
                        </div>
                        <button onClick={() => handlePlayCustomQuiz(quiz)} className="btn-secondary play-custom-btn">
                          <PlayCircle size={14} /> Play Review
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: FAN ART GALLERY */}
          {boardTab === 'gallery' && (
            <div className="art-gallery-pane">
              <form onSubmit={handleAddArt} className="add-art-form glass-card">
                <h3>🎨 Submit Fan Art link</h3>
                <div className="art-fields-row">
                  <input type="text" placeholder="Art Title..." value={newArtTitle} onChange={e => setNewArtTitle(e.target.value)} required />
                  <input type="text" placeholder="Image URL (Unsplash or web)..." value={newArtUrl} onChange={e => setNewArtUrl(e.target.value)} required />
                  <button type="submit" className="btn-primary">Add Art</button>
                </div>
              </form>

              <div className="art-gallery-grid">
                {artList.map((art) => (
                  <div key={art.id} className="art-card glass-card">
                    <img src={art.img} alt={art.title} className="art-image" />
                    <div className="art-details">
                      <h4>{art.title}</h4>
                      <p>by {art.artist}</p>
                      <button onClick={() => handleLikeArt(art.id)} className="art-like-btn">
                        <Heart size={14} fill="#e74c3c" color="#e74c3c" /> Likes ({art.likes})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      <AnimatePresence>
        {editProfileOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setEditProfileOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="modal-card glass-card profile-edit-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setEditProfileOpen(false)}>
                <X size={20} />
              </button>

              <form onSubmit={handleSaveProfile} className="profile-edit-form">
                <h2>Modify Cadet Credentials</h2>
                <div className="builder-input-group">
                  <label>Enter Nickname:</label>
                  <input type="text" value={tempName} onChange={e => setTempName(e.target.value)} required />
                </div>
                <div className="builder-input-group">
                  <label>Select Avatar Emoji:</label>
                  <select value={tempAvatar} onChange={e => setTempAvatar(e.target.value)} className="avatar-selector">
                    <option value="🍌">🍌 Banana</option>
                    <option value="🗣️">🗣️ Bello</option>
                    <option value="🕶️">🕶️ Stuart Goggle</option>
                    <option value="😈">😈 PX Mutant</option>
                    <option value="👾">👾 Monster Cyclops</option>
                    <option value="🔥">🔥 Bee-do Fire</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary save-profile-btn">
                  Save Changes
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PLAY CUSTOM QUIZ MODAL */}
      <AnimatePresence>
        {activePlayQuiz && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setActivePlayQuiz(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="modal-card glass-card custom-quiz-player-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActivePlayQuiz(null)}>
                <X size={20} />
              </button>

              <div className="custom-quiz-play-body">
                <span className="creator-credit">Trivia by: {activePlayQuiz.author}</span>
                <h2>{activePlayQuiz.question}</h2>

                <div className="custom-quiz-play-options">
                  {activePlayQuiz.options.map((opt, i) => {
                    let optClass = "";
                    if (playAnswered) {
                      if (opt === activePlayQuiz.answer) optClass = "correct-choice";
                      else if (opt === playAnswerSelected) optClass = "wrong-choice";
                      else optClass = "disabled-choice";
                    }
                    return (
                      <button 
                        key={i} 
                        onClick={() => handlePlaySubmit(opt)}
                        disabled={playAnswered}
                        className={`quiz-option-button ${optClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {playAnswered && (
                  <div className="feedback-custom-quiz-row">
                    {playAnswerSelected === activePlayQuiz.answer ? (
                      <p className="green-txt">🎉 Correct! You gained +15 XP</p>
                    ) : (
                      <p className="red-color">❌ Incorrect! Answer was: {activePlayQuiz.answer}</p>
                    )}
                    <button onClick={() => setActivePlayQuiz(null)} className="btn-primary">
                      Close Review
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .community-container {
          padding-bottom: 5rem;
        }
        .community-layout {
          display: grid;
          grid-template-columns: 1fr 2.5fr;
          gap: 2rem;
          align-items: start;
        }
        .profile-card {
          text-align: center;
          padding: 2rem 1.5rem;
          border-radius: 20px;
          margin-bottom: 1.5rem;
        }
        .profile-avatar-large {
          font-size: 3.5rem;
          margin-bottom: 1rem;
          animation: float 4s infinite ease-in-out;
        }
        .profile-role {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0.3rem 0 1.2rem;
        }
        .edit-profile-btn {
          width: 100%;
          justify-content: center;
          font-size: 0.85rem;
          padding: 0.5rem;
        }

        /* Challenges */
        .challenges-card {
          padding: 1.5rem;
          border-radius: 20px;
        }
        .challenges-card h3 {
          font-size: 1.15rem;
          margin-bottom: 1rem;
        }
        .challenge-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .challenge-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
        }
        .challenge-checkbox {
          width: 16px;
          height: 16px;
          cursor: pointer;
        }
        .challenge-reward {
          color: var(--minion-yellow);
          font-weight: 700;
        }
        .strikethrough {
          text-decoration: line-through;
          opacity: 0.5;
        }

        /* Tabs main board */
        .community-tabs {
          display: flex;
          gap: 0.8rem;
          padding: 0.8rem;
          border-radius: 20px;
          margin-bottom: 1.5rem;
          overflow-x: auto;
        }
        .comm-tab-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.6rem 1rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: 12px;
          color: var(--text-secondary);
          transition: var(--transition-bounce);
          white-space: nowrap;
        }
        .comm-tab-btn.active {
          background-color: var(--minion-yellow);
          color: var(--black);
        }

        /* Forum postings */
        .new-post-form {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          padding: 1.2rem;
          border-radius: 20px;
          margin-bottom: 1.5rem;
        }
        .post-textarea {
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-primary);
          padding: 0.8rem;
          border-radius: 12px;
          outline: none;
          resize: none;
          font-size: 0.95rem;
        }
        .post-textarea:focus {
          border-color: var(--minion-yellow);
        }
        .submit-post-btn {
          align-self: flex-end;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
        }
        .posts-feed {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .post-card {
          padding: 1.5rem;
          border-radius: 20px;
        }
        .post-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.8rem;
        }
        .post-author-details {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .author-icon {
          font-size: 1.2rem;
        }
        .author-name {
          font-weight: 700;
          color: var(--text-primary);
          display: block;
          font-size: 0.95rem;
        }
        .author-role {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        .post-body {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.5;
          margin-bottom: 1rem;
        }
        .post-footer {
          display: flex;
          justify-content: space-between;
          border-top: 1px solid var(--border-color);
          padding-top: 0.6rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .like-post-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-weight: 700;
          transition: var(--transition-smooth);
        }
        .like-post-btn.liked {
          color: #e74c3c;
        }

        /* Quiz Builder Form */
        .quiz-builder-form {
          padding: 1.8rem;
          border-radius: 20px;
          margin-bottom: 2rem;
        }
        .quiz-builder-form h3 {
          margin-bottom: 0.3rem;
        }
        .form-tip {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        .builder-input-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 1.2rem;
        }
        .builder-input-group label, .options-input-grid label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .builder-input-group input, .options-input-grid input, .avatar-selector {
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          color: var(--text-primary);
          padding: 0.7rem 1rem;
          border-radius: 10px;
          outline: none;
          font-size: 0.95rem;
        }
        .options-input-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1.2rem;
        }
        .build-btn {
          width: 100%;
          justify-content: center;
        }
        
        .created-quizzes-show h3 {
          margin-bottom: 1rem;
        }
        .no-quizzes-tip {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-style: italic;
        }
        .custom-quizzes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 1rem;
        }
        .custom-quiz-card {
          padding: 1.2rem;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 140px;
        }
        .quiz-creator-badge {
          font-size: 0.7rem;
          background: rgba(0,0,0,0.05);
          color: var(--text-secondary);
          padding: 0.1rem 0.5rem;
          border-radius: 50px;
          display: inline-block;
          margin-bottom: 0.4rem;
        }
        [data-theme='dark'] .quiz-creator-badge {
          background: rgba(255,255,255,0.08);
        }
        .custom-quiz-card h4 {
          font-size: 1rem;
          color: var(--text-primary);
          line-height: 1.3;
        }
        .play-custom-btn {
          padding: 0.4rem;
          font-size: 0.8rem;
          justify-content: center;
        }

        /* Custom Quiz Player */
        .creator-credit {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 0.4rem;
          display: block;
        }
        .custom-quiz-play-options {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.8rem;
          margin: 1.5rem 0;
        }
        .feedback-custom-quiz-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.8rem;
        }

        /* Art gallery */
        .add-art-form {
          padding: 1.5rem;
          border-radius: 20px;
          margin-bottom: 2rem;
        }
        .art-fields-row {
          display: flex;
          gap: 0.8rem;
          margin-top: 0.8rem;
        }
        .art-fields-row input {
          flex: 1;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          color: var(--text-primary);
          padding: 0.6rem 0.8rem;
          border-radius: 10px;
          outline: none;
          font-size: 0.9rem;
        }
        .art-gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1.5rem;
        }
        .art-card {
          padding: 0;
          overflow: hidden;
          border-radius: 20px;
        }
        .art-image {
          width: 100%;
          aspect-ratio: 1.2;
          object-fit: cover;
          display: block;
        }
        .art-details {
          padding: 1rem;
        }
        .art-details h4 {
          font-size: 1rem;
          color: var(--text-primary);
        }
        .art-details p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 0.1rem;
          margin-bottom: 0.6rem;
        }
        .art-like-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .community-layout {
            grid-template-columns: 1fr;
          }
          .options-input-grid {
            grid-template-columns: 1fr;
          }
          .art-fields-row {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
