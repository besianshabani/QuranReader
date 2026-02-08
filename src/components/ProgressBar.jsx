export default function ProgressBar({ learned, total }) {
  const percentage = total > 0 ? Math.round((learned / total) * 100) : 0;

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">Learning Progress</span>
        <span className="progress-count">{learned} / {total} letters</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>
      <div className="progress-percentage">{percentage}% Complete</div>
    </div>
  );
}
