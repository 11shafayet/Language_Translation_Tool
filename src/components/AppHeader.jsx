export function AppHeader({ onSwapLanguages }) {
  return (
    <header className="translator__header">
      <div>
        <p className="eyebrow">Translation workspace</p>
        <h1 id="app-title">Language Translation Tool</h1>
      </div>
      <button
        className="icon-button"
        type="button"
        aria-label="Swap source and target languages"
        title="Swap languages"
        onClick={onSwapLanguages}
      >
        <span aria-hidden="true">⇄</span>
      </button>
    </header>
  );
}
