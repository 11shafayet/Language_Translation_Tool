import { useEffect, useRef, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { LanguageSelector } from "./components/LanguageSelector";
import { SourcePanel } from "./components/SourcePanel";
import { StatusBar } from "./components/StatusBar";
import { TranslationPanel } from "./components/TranslationPanel";
import { MAX_CHARS } from "./constants/languages";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import { translateText } from "./services/translationApi";
import { copyTextToClipboard } from "./utils/clipboard";

function App() {
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("es");
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [status, setStatus] = useState({ message: "", isError: false });
  const [isLoading, setIsLoading] = useState(false);
  const [copyLabel, setCopyLabel] = useState("Copy");
  const abortControllerRef = useRef(null);
  const copyTimerRef = useRef(null);

  function showStatus(message, isError = false) {
    setStatus({ message, isError });
  }

  const { canSpeak, isSpeaking, stopSpeech, toggleSpeech } = useSpeechSynthesis(showStatus);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleTranslate(event) {
    event.preventDefault();

    const text = sourceText.trim();

    if (!text) {
      showStatus("Enter text before translating.", true);
      return;
    }

    if (sourceLanguage === targetLanguage) {
      showStatus("Choose two different languages.", true);
      return;
    }

    setIsLoading(true);
    setTranslatedText("");
    setCopyLabel("Copy");
    stopSpeech();
    showStatus("Contacting translation service...");

    try {
      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();

      const result = await translateText({
        text,
        from: sourceLanguage,
        to: targetLanguage,
        signal: abortControllerRef.current.signal,
      });
      setTranslatedText(result);
      showStatus("Translation complete.");
    } catch (error) {
      if (error.name !== "AbortError") {
        showStatus(error.message || "Translation failed. Try again.", true);
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleSourceTextChange(event) {
    setSourceText(event.target.value);
    setCopyLabel("Copy");
    stopSpeech();

    if (!event.target.value.trim()) {
      setTranslatedText("");
      showStatus("");
    }
  }

  function handleSourceLanguageChange(event) {
    setSourceLanguage(event.target.value);
    stopSpeech();
  }

  function handleTargetLanguageChange(event) {
    setTargetLanguage(event.target.value);
    stopSpeech();
  }

  function handleSwapLanguages() {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);

    if (translatedText) {
      setSourceText(translatedText.slice(0, MAX_CHARS));
      setTranslatedText("");
      setCopyLabel("Copy");
      showStatus("Languages swapped.");
      stopSpeech();
    }
  }

  async function handleCopy() {
    if (!translatedText) return;

    try {
      await copyTextToClipboard(translatedText);
      setCopyLabel("Copied");
      showStatus("Copied to clipboard.");
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopyLabel("Copy"), 1800);
    } catch {
      showStatus("Copy is unavailable in this browser.", true);
    }
  }

  function handleSpeechToggle() {
    toggleSpeech(translatedText, targetLanguage);
  }

  return (
    <main className="app-shell">
      <section className="translator" aria-labelledby="app-title">
        <AppHeader onSwapLanguages={handleSwapLanguages} />

        <form className="translator__form" onSubmit={handleTranslate}>
          <div className="language-row">
            <LanguageSelector
              label="From"
              value={sourceLanguage}
              onChange={handleSourceLanguageChange}
            />
            <LanguageSelector
              label="To"
              value={targetLanguage}
              onChange={handleTargetLanguageChange}
            />
          </div>

          <div className="panels">
            <SourcePanel value={sourceText} onChange={handleSourceTextChange} />
            <TranslationPanel
              copyLabel={copyLabel}
              isSpeaking={isSpeaking}
              canSpeak={canSpeak}
              translatedText={translatedText}
              onCopy={handleCopy}
              onSpeechToggle={handleSpeechToggle}
            />
          </div>

          <StatusBar isLoading={isLoading} status={status} />
        </form>
      </section>
    </main>
  );
}

export default App;
