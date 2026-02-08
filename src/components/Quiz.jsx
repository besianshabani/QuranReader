import { useState, useEffect, useCallback } from 'react';
import { useAudio } from './AudioPlayer';

// Fisher-Yates shuffle
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Quiz({ letters, onComplete }) {
  const [shuffledLetters, setShuffledLetters] = useState(() => shuffle(letters));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const { playAudio } = useAudio();

  const currentLetter = shuffledLetters[currentIndex];
  const totalQuestions = shuffledLetters.length;

  const generateOptions = useCallback((correctLetter) => {
    const otherLetters = letters.filter(l => l.id !== correctLetter.id);
    const wrongOptions = shuffle(otherLetters).slice(0, 3);
    return shuffle([...wrongOptions, correctLetter]);
  }, [letters]);

  useEffect(() => {
    if (currentLetter) {
      setOptions(generateOptions(currentLetter));
      setSelected(null);
      setIsCorrect(null);
    }
  }, [currentIndex, currentLetter, generateOptions]);

  const handleOptionClick = (letter) => {
    if (selected !== null) return;

    setSelected(letter.id);
    const correct = letter.id === currentLetter.id;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 1);
      playAudio(currentLetter.audio);
    }

    setTimeout(() => {
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleRestart = () => {
    setShuffledLetters(shuffle(letters));
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelected(null);
    setIsCorrect(null);
  };

  const handlePlaySound = () => {
    playAudio(currentLetter.audio);
  };

  if (showResult) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div className="quiz-result">
        <h2>Quiz Complete!</h2>
        <div className="result-score">
          <div className="score-circle">
            <span className="score-number">{score}</span>
            <span className="score-total">/ {totalQuestions}</span>
          </div>
          <p className="score-percentage">{percentage}% Correct</p>
        </div>
        <p className="result-message">
          {percentage === 100 ? 'Perfect! Excellent work!' :
           percentage >= 80 ? 'Great job! Keep practicing!' :
           percentage >= 60 ? 'Good effort! Review the letters you missed.' :
           'Keep practicing! You\'ll get better!'}
        </p>
        <div className="result-actions">
          <button className="quiz-button" onClick={handleRestart}>
            Try Again
          </button>
          <button className="quiz-button secondary" onClick={onComplete}>
            Back to Letters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <span className="quiz-progress">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <span className="quiz-score">Score: {score}</span>
      </div>

      <div className="quiz-question">
        <p>What is the name of this letter?</p>
        <div className="quiz-letter" onClick={handlePlaySound}>
          <span>{currentLetter.isolated}</span>
          <button className="quiz-play-btn" aria-label="Play pronunciation">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
        <div className="quiz-forms">
          <div className="quiz-form-item">
            <span className="quiz-form-arabic">{currentLetter.initial}</span>
            <span className="quiz-form-label">Initial</span>
          </div>
          <div className="quiz-form-item">
            <span className="quiz-form-arabic">{currentLetter.medial}</span>
            <span className="quiz-form-label">Medial</span>
          </div>
          <div className="quiz-form-item">
            <span className="quiz-form-arabic">{currentLetter.final}</span>
            <span className="quiz-form-label">Final</span>
          </div>
        </div>
      </div>

      <div className="quiz-options">
        {options.map((letter) => (
          <button
            key={letter.id}
            className={`quiz-option ${
              selected === letter.id
                ? isCorrect
                  ? 'correct'
                  : 'incorrect'
                : selected !== null && letter.id === currentLetter.id
                ? 'correct'
                : ''
            }`}
            onClick={() => handleOptionClick(letter)}
            disabled={selected !== null}
          >
            {letter.name}
          </button>
        ))}
      </div>
    </div>
  );
}
