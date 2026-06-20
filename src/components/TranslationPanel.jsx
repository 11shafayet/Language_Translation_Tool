export function TranslationPanel({
  copyLabel,
  isSpeaking,
  canSpeak,
  translatedText,
  onCopy,
  onSpeechToggle,
}) {
  return (
    <section className="panel panel--output" aria-live="polite" aria-labelledby="output-label">
      <div className="panel__topline">
        <span className="panel__label" id="output-label">
          Translation
        </span>
        <div className="output-actions">
          <button
            className="copy-button"
            type="button"
            onClick={onCopy}
            disabled={!translatedText}
          >
            <span aria-hidden="true">⧉</span>
            {copyLabel}
          </button>
          <button
            className="speech-button"
            type="button"
            aria-label={isSpeaking ? "Pause translation audio" : "Play translation audio"}
            title={isSpeaking ? "Pause" : "Play"}
            onClick={onSpeechToggle}
            disabled={!translatedText || !canSpeak}
          >
            <span aria-hidden="true">{isSpeaking ? "⏸" : "▶"}</span>
            {isSpeaking ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <p className={`translated-text ${translatedText ? "has-content" : ""}`}>
        {translatedText || "Translation appears here."}
      </p>
    </section>
  );
}
