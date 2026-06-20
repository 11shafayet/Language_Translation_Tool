import { MAX_CHARS } from "../constants/languages";

export function SourcePanel({ value, onChange }) {
  return (
    <label className="panel">
      <span className="panel__label">Source text</span>
      <textarea
        value={value}
        maxLength={MAX_CHARS}
        placeholder="Enter text to translate"
        onChange={onChange}
      />
      <span className="counter">
        {value.length} / {MAX_CHARS}
      </span>
    </label>
  );
}
