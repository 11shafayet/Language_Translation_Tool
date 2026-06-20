export function StatusBar({ isLoading, status }) {
  return (
    <div className="status-row">
      <p className={`status ${status.isError ? "is-error" : ""}`} role="status">
        {status.message}
      </p>
      <button className="primary-button" type="submit" disabled={isLoading}>
        <span aria-hidden="true">{isLoading ? "..." : "→"}</span>
        {isLoading ? "Translating" : "Translate"}
      </button>
    </div>
  );
}
