import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Volume2, Star, Sparkles, TrendingUp, Heart } from 'lucide-react';
import { DICTIONARY } from '../data/minioneseData';
import { playSoundEffect, speakMinionWord } from '../utils/audio';

export default function InteractiveDictionary({ soundEnabled, favorites, toggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wordOfTheDay, setWordOfTheDay] = useState(null);

  const categories = ["All", "Greetings", "Food", "Numbers", "Conversations", "Expressions", "Purple", "Monster"];

  // Select Word of the Day based on the current date
  useEffect(() => {
    const today = new Date().getDate();
    const wordIndex = today % DICTIONARY.length;
    setWordOfTheDay(DICTIONARY[wordIndex]);
  }, []);

  const handleSpeak = (word) => {
    speakMinionWord(word.minionese, word.phonetic, soundEnabled);
  };

  const handleHeartClick = (word, e) => {
    e.stopPropagation();
    playSoundEffect('click', soundEnabled);
    toggleFavorite(word.minionese);
  };

  // Filter dictionary based on search query and active category
  const filteredWords = DICTIONARY.filter(word => {
    const matchesSearch = word.minionese.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          word.english.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || word.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const trendingWords = DICTIONARY.filter(w => w.trending).slice(0, 3);

  return (
    <div className="dictionary-container">
      <div className="section-header">
        <h2 className="section-title">Minionese Dictionary</h2>
        <p className="section-subtitle">
          Decode the chaotic dialect of Minions. Search words, tap to vocalize, and build your vocabulary.
        </p>
      </div>

      <div className="dict-layout">
        {/* Dictionary Left: Search & Main entries list */}
        <div className="dict-main">
          {/* Search bar & filter pills */}
          <div className="dict-controls glass-card">
            <div className="search-bar-wrapper">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                placeholder="Search Minionese or English (e.g. Bello, Ice Cream)..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="dictionary-search-input"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")} className="clear-search-btn">✕</button>
              )}
            </div>

            <div className="category-pills">
              {categories.map((cat, idx) => (
                <button 
                  key={idx}
                  onClick={() => {
                    playSoundEffect('click', soundEnabled);
                    setSelectedCategory(cat);
                  }}
                  className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Words Listing Grid */}
          <motion.div layout className="dictionary-words-grid">
            <AnimatePresence mode="popLayout">
              {filteredWords.length > 0 ? (
                filteredWords.map((word) => {
                  const isFavorited = favorites.includes(word.minionese);

                  return (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                      key={word.minionese}
                      onClick={() => handleSpeak(word)}
                      className={`word-card glass-card ${word.category.toLowerCase()}-card-theme`}
                    >
                      <div className="word-card-header">
                        <span className="word-category-tag">{word.category}</span>
                        <button 
                          onClick={(e) => handleHeartClick(word, e)} 
                          className={`fav-heart-btn ${isFavorited ? 'favorited' : ''}`}
                          aria-label="Add to favorites"
                        >
                          <Heart size={18} fill={isFavorited ? "currentColor" : "none"} />
                        </button>
                      </div>

                      <div className="word-card-content">
                        <h3 className="word-term">{word.minionese}</h3>
                        <p className="word-phonetics">{word.phonetic}</p>
                        <p className="word-definition">Meaning: <strong>{word.english}</strong></p>
                      </div>

                      <div className="word-card-footer">
                        <p className="word-usage">"{word.usage}"</p>
                        <button className="speak-btn-card">
                          <Volume2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="no-results glass-card">
                  <span className="no-results-emoji">😢</span>
                  <h3>Poka? No words found!</h3>
                  <p>Try searching another keyword or changing the category filter.</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Dictionary Right: Widgets (Word of the Day & Trending) */}
        <div className="dict-sidebar">
          {/* Word of the Day */}
          {wordOfTheDay && (
            <motion.div 
              whileHover={{ y: -6 }}
              className="widget-card glass-card word-of-the-day-widget"
              onClick={() => handleSpeak(wordOfTheDay)}
            >
              <div className="widget-header">
                <Sparkles size={18} className="widget-icon yellow-color" />
                <span>Word of the Day</span>
              </div>
              <h3 className="widget-main-term">{wordOfTheDay.minionese}</h3>
              <p className="widget-phonetic">{wordOfTheDay.phonetic}</p>
              <p className="widget-def">"{wordOfTheDay.english}"</p>
              <p className="widget-usage">Example: <em>{wordOfTheDay.usage}</em></p>
              <div className="widget-tap-hint">🔊 Tap card to listen</div>
            </motion.div>
          )}

          {/* Trending words */}
          <div className="widget-card glass-card trending-widget">
            <div className="widget-header">
              <TrendingUp size={18} className="widget-icon purple-color" />
              <span>Trending Words</span>
            </div>
            <div className="trending-list">
              {trendingWords.map((word, idx) => (
                <div 
                  key={idx} 
                  onClick={() => handleSpeak(word)} 
                  className="trending-item"
                >
                  <div className="trending-rank">#{idx + 1}</div>
                  <div className="trending-info">
                    <h4>{word.minionese}</h4>
                    <p>{word.english}</p>
                  </div>
                  <Volume2 size={14} className="trending-speak-icon" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dictionary-container {
          padding-bottom: 5rem;
        }
        .dict-layout {
          display: grid;
          grid-template-columns: 3fr 1.2fr;
          gap: 2rem;
          align-items: start;
        }
        .dict-controls {
          padding: 1.5rem;
          border-radius: 20px;
          margin-bottom: 2rem;
        }
        .search-bar-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          background: rgba(0, 0, 0, 0.04);
          border-radius: 12px;
          border: 1.5px solid var(--border-color);
          padding: 0.1rem 0.8rem;
          margin-bottom: 1.2rem;
        }
        [data-theme='dark'] .search-bar-wrapper {
          background: rgba(255, 255, 255, 0.04);
        }
        .search-icon {
          color: var(--text-secondary);
        }
        .dictionary-search-input {
          width: 100%;
          border: none;
          background: transparent;
          color: var(--text-primary);
          padding: 0.8rem;
          font-size: 1rem;
          outline: none;
        }
        .clear-search-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-weight: bold;
          font-size: 1rem;
        }
        .category-pills {
          display: flex;
          gap: 0.6rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
          scrollbar-width: none; /* Hide scrollbar in Firefox */
        }
        .category-pills::-webkit-scrollbar {
          display: none; /* Hide scrollbar in Chrome/Safari */
        }
        .category-pill {
          background: rgba(0,0,0,0.03);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.4rem 1rem;
          border-radius: 50px;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.85rem;
          white-space: nowrap;
          transition: var(--transition-bounce);
        }
        [data-theme='dark'] .category-pill {
          background: rgba(255, 255, 255, 0.03);
        }
        .category-pill:hover, .category-pill.active {
          background: var(--minion-yellow);
          color: var(--black);
          border-color: var(--minion-yellow);
          transform: scale(1.05);
        }
        
        /* Words cards grid */
        .dictionary-words-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1.5rem;
        }
        .word-card {
          padding: 1.2rem;
          cursor: pointer;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 180px;
          position: relative;
          transition: var(--transition-bounce);
        }
        .word-card:hover {
          transform: translateY(-6px);
        }
        .word-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .word-category-tag {
          font-size: 0.7rem;
          font-weight: 800;
          background: rgba(0, 0, 0, 0.05);
          color: var(--text-secondary);
          padding: 0.15rem 0.6rem;
          border-radius: 50px;
        }
        [data-theme='dark'] .word-category-tag {
          background: rgba(255, 255, 255, 0.08);
        }
        .fav-heart-btn {
          background: transparent;
          border: none;
          color: #bdc3c7;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .fav-heart-btn:hover {
          color: #e74c3c;
          transform: scale(1.2);
        }
        .fav-heart-btn.favorited {
          color: #e74c3c;
        }
        .word-card-content {
          margin-top: 0.6rem;
          flex-grow: 1;
        }
        .word-term {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--text-primary);
        }
        .word-phonetics {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 0.3rem;
        }
        .word-definition {
          font-size: 0.85rem;
          color: var(--text-primary);
        }
        .word-card-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 0.5rem;
        }
        .word-usage {
          font-size: 0.8rem;
          font-style: italic;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 150px;
        }
        .speak-btn-card {
          background: rgba(0, 0, 0, 0.04);
          border: none;
          color: var(--text-secondary);
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        [data-theme='dark'] .speak-btn-card {
          background: rgba(255, 255, 255, 0.08);
        }
        .word-card:hover .speak-btn-card {
          background: var(--minion-yellow);
          color: var(--black);
          transform: scale(1.1);
        }

        /* Specific thematic card highlights based on category */
        .purple-card-theme {
          border-left: 5px solid var(--evil-purple);
        }
        .monster-card-theme {
          border-left: 5px solid var(--monster-green);
        }

        /* Sidebar widgets */
        .dict-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .widget-card {
          padding: 1.5rem;
          border-radius: 20px;
          cursor: pointer;
        }
        .widget-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-weight: 800;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          text-transform: uppercase;
        }
        .widget-icon.yellow-color { color: #f1c40f; }
        .widget-icon.purple-color { color: var(--evil-purple); }
        .widget-main-term {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          color: var(--text-primary);
        }
        .widget-phonetic {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 0.5rem;
        }
        .widget-def {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        .widget-usage {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.2rem;
        }
        .widget-tap-hint {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-align: center;
          border-top: 1px dashed var(--border-color);
          padding-top: 0.6rem;
        }
        
        .trending-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .trending-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          padding: 0.5rem;
          border-radius: 10px;
          transition: var(--transition-smooth);
        }
        .trending-item:hover {
          background-color: var(--border-color);
        }
        .trending-rank {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--minion-yellow);
        }
        .trending-info {
          flex-grow: 1;
        }
        .trending-info h4 {
          font-size: 0.95rem;
          color: var(--text-primary);
        }
        .trending-info p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .trending-speak-icon {
          color: var(--text-secondary);
          opacity: 0.5;
        }
        .trending-item:hover .trending-speak-icon {
          opacity: 1;
          color: var(--text-primary);
        }

        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 4rem 2rem;
          border-radius: 20px;
        }
        .no-results-emoji {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: block;
        }

        @media (max-width: 900px) {
          .dict-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
