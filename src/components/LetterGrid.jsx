import LetterCard from './LetterCard';

export default function LetterGrid({ letters, learnedLetters, onLetterClick }) {
  return (
    <div className="letter-grid">
      {letters.map((letter) => (
        <LetterCard
          key={letter.id}
          letter={letter}
          onClick={onLetterClick}
          isLearned={learnedLetters.includes(letter.id)}
        />
      ))}
    </div>
  );
}
