import { useState, useEffect } from 'react';
import { arabicAlphabet } from './data/alphabet';
import LetterGrid from './components/LetterGrid';
import LetterDetail from './components/LetterDetail';
import ProgressBar from './components/ProgressBar';
import Quiz from './components/Quiz';

const STORAGE_KEY = 'quran-reader-progress';

// Safe localStorage wrapper
const storage = {
  get: (key) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn('localStorage not available:', e);
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('localStorage not available:', e);
    }
  }
};

function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [learnedLetters, setLearnedLetters] = useState([]);
  const [stats, setStats] = useState({
    totalSessions: 0,
    lastSessionDate: null,
    streak: 0,
    learnedDates: {}, // { letterId: dateString }
  });
  const [view, setView] = useState('learn'); // 'learn' or 'quiz'

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = storage.get(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLearnedLetters(parsed.learnedLetters || []);
        setStats(prev => ({
          ...prev,
          ...parsed.stats,
        }));
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }

    // Track session
    const savedStats = storage.get(STORAGE_KEY);
    const parsed = savedStats ? JSON.parse(savedStats) : {};
    const prevStats = parsed.stats || {};
    const today = new Date().toISOString().split('T')[0];
    const lastDate = prevStats.lastSessionDate;

    let streak = prevStats.streak || 0;
    if (lastDate === today) {
      // Same day, no change
    } else {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      streak = lastDate === yesterday ? streak + 1 : 1;
    }

    const newStats = {
      ...prevStats,
      totalSessions: (prevStats.totalSessions || 0) + 1,
      lastSessionDate: today,
      streak,
      learnedDates: prevStats.learnedDates || {},
    };

    setStats(newStats);
    storage.set(STORAGE_KEY, JSON.stringify({
      learnedLetters: parsed.learnedLetters || [],
      stats: newStats,
    }));
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    storage.set(STORAGE_KEY, JSON.stringify({ learnedLetters, stats }));
  }, [learnedLetters, stats]);

  const handleLetterClick = (letter) => {
    setSelectedLetter(letter);
  };

  const handleCloseDetail = () => {
    setSelectedLetter(null);
  };

  const handleMarkLearned = (letterId) => {
    setLearnedLetters((prev) => {
      if (prev.includes(letterId)) {
        // Unmark - remove date
        setStats(s => {
          const { [letterId]: _, ...rest } = s.learnedDates;
          return { ...s, learnedDates: rest };
        });
        return prev.filter((id) => id !== letterId);
      }
      // Mark learned - record date
      setStats(s => ({
        ...s,
        learnedDates: {
          ...s.learnedDates,
          [letterId]: new Date().toISOString().split('T')[0],
        },
      }));
      return [...prev, letterId];
    });
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress?')) {
      setLearnedLetters([]);
      setStats(s => ({ ...s, learnedDates: {} }));
    }
  };

  const handleResetStats = () => {
    if (window.confirm('Are you sure you want to reset all stats?')) {
      setLearnedLetters([]);
      setStats({
        totalSessions: 0,
        lastSessionDate: null,
        streak: 0,
        learnedDates: {},
      });
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <p className="app-subtitle">Learn the Arabic Alphabet</p>
        <a
          href="https://buy.stripe.com/fZubJ0enVbG65Pba995Vu00"
          target="_blank"
          rel="noopener noreferrer"
          className="donate-button"
          title="Support a Muslim Developer"
        >
          ?
        </a>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-button ${view === 'learn' ? 'active' : ''}`}
          onClick={() => setView('learn')}
        >
          Learn Letters
        </button>
        <button
          className={`nav-button ${view === 'quiz' ? 'active' : ''}`}
          onClick={() => setView('quiz')}
        >
          Quiz Mode
        </button>
      </nav>

      <main className="app-main">
        {view === 'learn' ? (
          <>
            <ProgressBar
              learned={learnedLetters.length}
              total={arabicAlphabet.length}
            />

            <div className="stats-bar">
              <div className="stat-item">
                <span className="stat-value">{stats.totalSessions}</span>
                <span className="stat-label">Sessions</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{stats.streak}</span>
                <span className="stat-label">Day Streak</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{learnedLetters.length}</span>
                <span className="stat-label">Learned</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{arabicAlphabet.length - learnedLetters.length}</span>
                <span className="stat-label">Remaining</span>
              </div>
            </div>

            <div className="section-header">
              <h2>Arabic Letters</h2>
              <p>Click on a letter to hear its pronunciation and see all forms</p>
            </div>

            <LetterGrid
              letters={arabicAlphabet}
              learnedLetters={learnedLetters}
              onLetterClick={handleLetterClick}
            />

            {(learnedLetters.length > 0 || stats.totalSessions > 0) && (
              <div className="reset-actions">
                {learnedLetters.length > 0 && (
                  <button className="reset-button" onClick={handleResetProgress}>
                    Reset Progress
                  </button>
                )}
                <button className="reset-button" onClick={handleResetStats}>
                  Reset All Stats
                </button>
              </div>
            )}

            {selectedLetter && (
              <LetterDetail
                letter={selectedLetter}
                onClose={handleCloseDetail}
                onMarkLearned={handleMarkLearned}
                isLearned={learnedLetters.includes(selectedLetter.id)}
              />
            )}
          </>
        ) : (
          <Quiz
            letters={arabicAlphabet}
            onComplete={() => setView('learn')}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Stage 1: Alphabet Learning</p>
      </footer>
    </div>
  );
}

export default App;
