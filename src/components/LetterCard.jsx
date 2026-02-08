export default function LetterCard({ letter, onClick, isLearned }) {
  const handleClick = () => {
    if (onClick) {
      onClick(letter);
    }
  };

  return (
    <div
      className={`letter-card ${isLearned ? 'learned' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`Letter ${letter.name}, click to hear pronunciation`}
    >
      <div className="letter-arabic">{letter.isolated}</div>
      <div className="letter-name">{letter.name}</div>
      {isLearned && (
        <div className="learned-badge" aria-label="Learned">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>
      )}
    </div>
  );
}
