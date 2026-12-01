import "./DataState.css";
export default function DataState({ loading, error, isEmpty, emptyTitle, emptyHint, onRetry, children }) {
  if (error) {
    return (
      <div className="state state-error">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }
  if (loading) {
    return (
      <div className="skeleton-list">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="skeleton-row" />
        ))}
      </div>
    );
  }
  if (isEmpty) {
    return (
      <div className="state">
        <h3>{emptyTitle}</h3>
        <p>{emptyHint}</p>
      </div>
    );
  }
  return children;
}
