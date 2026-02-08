import { useState, useEffect, useCallback, useRef } from 'react';
import { useAudio } from './AudioPlayer';

export default function LetterDetail({ letter, onClose, onMarkLearned, isLearned }) {
  const { playAudio, stop } = useAudio();
  const [currentVowelIndex, setCurrentVowelIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const timeoutIdsRef = useRef([]);

  // Extract letter key from audio path: '/assets/audio/ba.mp3' → 'ba'
  const letterKey = letter ? letter.audio.replace('/assets/audio/', '').replace('.mp3', '') : '';

  // Vowel combinations for the letter
  const vowelCombinations = letter ? [
    {
      vowel: 'fatha',
      symbol: 'ـَ',
      combined: letter.isolated + '\u064E', // Letter + Fatha
      sound: 'a',
      label: 'Fatha (a)',
      audio: `/assets/audio/vowels/${letterKey}-a.mp3`
    },
    {
      vowel: 'kasra',
      symbol: 'ـِ',
      combined: letter.isolated + '\u0650', // Letter + Kasra
      sound: 'i',
      label: 'Kasra (i)',
      audio: `/assets/audio/vowels/${letterKey}-i.mp3`
    },
    {
      vowel: 'damma',
      symbol: 'ـُ',
      combined: letter.isolated + '\u064F', // Letter + Damma
      sound: 'u',
      label: 'Damma (u)',
      audio: `/assets/audio/vowels/${letterKey}-u.mp3`
    },
  ] : [];

  const forms = letter ? [
    { name: 'Isolated', form: letter.isolated },
    { name: 'Initial', form: letter.initial },
    { name: 'Medial', form: letter.medial },
    { name: 'Final', form: letter.final },
  ] : [];

  // Play audio for current vowel using mp3 files
  const playVowelAudio = useCallback((index) => {
    if (!letter || !vowelCombinations[index]) return;
    playAudio(vowelCombinations[index].audio);
  }, [letter, vowelCombinations, playAudio]);

  // Clear all timeouts
  const clearAllTimeouts = useCallback(() => {
    timeoutIdsRef.current.forEach(id => clearTimeout(id));
    timeoutIdsRef.current = [];
  }, []);

  // Play sequence of vowels
  const playSequence = useCallback(() => {
    if (!letter || isPlaying) return;

    clearAllTimeouts();
    setIsPlaying(true);

    vowelCombinations.forEach((_, index) => {
      const delay = index * 1500; // 1.5 seconds between each

      const tid = setTimeout(() => {
        setCurrentVowelIndex(index);
        playVowelAudio(index);
      }, delay);

      timeoutIdsRef.current.push(tid);
    });

    // Reset after all played
    const resetTid = setTimeout(() => {
      setCurrentVowelIndex(-1);
      setIsPlaying(false);
    }, vowelCombinations.length * 1500 + 500);

    timeoutIdsRef.current.push(resetTid);
  }, [letter, isPlaying, vowelCombinations, playVowelAudio, clearAllTimeouts]);

  // Play letter audio first, then vowel sequence after it ends
  const playLetterThenVowels = useCallback(() => {
    if (!letter) return;

    setIsPlaying(true);

    // Play the letter name audio first
    const letterAudio = new Audio(letter.audio);

    letterAudio.onended = () => {
      // Small pause after letter audio, then start vowels
      const pauseTid = setTimeout(() => {
        // Play vowel sequence
        vowelCombinations.forEach((_, index) => {
          const delay = index * 1500;

          const tid = setTimeout(() => {
            setCurrentVowelIndex(index);
            playVowelAudio(index);
          }, delay);

          timeoutIdsRef.current.push(tid);
        });

        // Reset after all played
        const resetTid = setTimeout(() => {
          setCurrentVowelIndex(-1);
          setIsPlaying(false);
        }, vowelCombinations.length * 1500 + 500);

        timeoutIdsRef.current.push(resetTid);
      }, 400);

      timeoutIdsRef.current.push(pauseTid);
    };

    letterAudio.onerror = () => {
      // If letter audio fails, just play vowels
      playSequence();
    };

    letterAudio.play().catch(() => {
      playSequence();
    });
  }, [letter, vowelCombinations, playVowelAudio, playSequence]);

  // Auto-play sequence when modal opens
  useEffect(() => {
    if (!letter) return;

    // Start after modal animation (500ms)
    const startDelay = setTimeout(() => {
      playLetterThenVowels();
    }, 500);

    return () => {
      clearTimeout(startDelay);
      clearAllTimeouts();
      setIsPlaying(false);
      setCurrentVowelIndex(-1);
      stop();
    };
  }, [letter]);

  // Play single vowel on click
  const handleVowelClick = (index) => {
    setCurrentVowelIndex(index);
    playVowelAudio(index);

    setTimeout(() => {
      if (!isPlaying) setCurrentVowelIndex(-1);
    }, 1000);
  };

  const handlePlayAudio = () => {
    playAudio(letter.audio);
  };

  if (!letter) return null;

  return (
    <div className="letter-detail-overlay" onClick={onClose}>
      <div className="letter-detail" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose} aria-label="Close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>

        <div className="letter-detail-header">
          <div className="letter-detail-main" onClick={handlePlayAudio}>
            <span className="letter-detail-arabic">{letter.isolated}</span>
            <button className="play-button" aria-label="Play pronunciation">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>
          <h2 className="letter-detail-name">{letter.name}</h2>
          <p className="letter-detail-arabic-name">{letter.arabic}</p>
        </div>

        {/* Vowel Combinations Section */}
        <div className="vowel-section">
          <div className="vowel-header">
            <h3>With Vowels</h3>
            <button
              className="replay-button"
              onClick={playLetterThenVowels}
              disabled={isPlaying}
              aria-label="Replay vowels"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
              </svg>
            </button>
          </div>
          <div className="vowel-grid">
            {vowelCombinations.map((item, index) => (
              <div
                key={item.vowel}
                className={`vowel-item ${currentVowelIndex === index ? 'active' : ''}`}
                onClick={() => handleVowelClick(index)}
              >
                <div className="vowel-arabic">{item.combined}</div>
                <div className="vowel-sound">{letter.name.toLowerCase()}{item.sound}</div>
                <div className="vowel-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="letter-forms">
          <h3>Letter Forms</h3>
          <div className="forms-grid">
            {forms.map((item) => (
              <div key={item.name} className="form-item">
                <div className="form-arabic">{item.form}</div>
                <div className="form-name">{item.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="letter-info">
          <p className="letter-description">{letter.description}</p>
          <p className="connector-type">
            <strong>Type:</strong> {letter.connectorType === 'connector' ? 'Connects to next letter' : 'Does not connect to next letter'}
          </p>
        </div>

        <button
          className={`mark-learned-button ${isLearned ? 'learned' : ''}`}
          onClick={() => onMarkLearned(letter.id)}
        >
          {isLearned ? (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              Learned
            </>
          ) : (
            'Mark as Learned'
          )}
        </button>
      </div>
    </div>
  );
}
