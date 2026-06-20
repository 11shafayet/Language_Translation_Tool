import { useEffect, useRef, useState } from "react";

export function useSpeechSynthesis(onStatus) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const utteranceRef = useRef(null);

  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    if (!canSpeak) return undefined;

    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [canSpeak]);

  function stopSpeech() {
    window.speechSynthesis?.cancel();
    utteranceRef.current = null;
    setIsSpeaking(false);
  }

  function getVoiceForLanguage(languageCode) {
    const availableVoices = voices.length ? voices : window.speechSynthesis?.getVoices() || [];
    const normalizedCode = languageCode.toLowerCase();
    const baseCode = normalizedCode.split("-")[0];

    return (
      availableVoices.find((voice) => voice.lang.toLowerCase() === normalizedCode) ||
      availableVoices.find((voice) => voice.lang.toLowerCase().startsWith(`${baseCode}-`)) ||
      availableVoices.find((voice) => voice.default) ||
      availableVoices[0]
    );
  }

  function toggleSpeech(text, languageCode) {
    if (!text || !canSpeak) return;

    if (isSpeaking) {
      window.speechSynthesis.pause();
      setIsSpeaking(false);
      onStatus("Speech paused.");
      return;
    }

    if (window.speechSynthesis.paused && utteranceRef.current) {
      window.speechSynthesis.resume();
      setIsSpeaking(true);
      onStatus("Reading translation aloud.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = getVoiceForLanguage(languageCode);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = languageCode;
    }

    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onpause = () => setIsSpeaking(false);
    utterance.onresume = () => setIsSpeaking(true);
    utterance.onend = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
    };
    utterance.onerror = (event) => {
      utteranceRef.current = null;
      setIsSpeaking(false);

      if (event.error === "canceled" || event.error === "interrupted") {
        return;
      }

      onStatus("Text-to-speech is unavailable for this language or browser.", true);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    onStatus("Reading translation aloud.");
  }

  return {
    canSpeak,
    isSpeaking,
    stopSpeech,
    toggleSpeech,
  };
}
