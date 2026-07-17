/**
 * ProgressBar — thin bar showing how full an event is (percent of spots taken).
 */
export default function ProgressBar({ percent }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}
