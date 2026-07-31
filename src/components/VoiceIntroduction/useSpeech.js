import { useCallback, useEffect, useRef, useState } from "react";

const VOICE_ENABLED_KEY = "voiceEnabled";

const MALE_PATTERNS = /david|mark|\bguy\b|ravi|\bmale\b/i;

const FEMALE_PATTERNS = /female|woman|samantha|karen|zira|neerja|heera|aria/i;

function pickFemaleVoice(voices) {
  if (!voices.length) return null;
  const candidates = voices.filter((v) => !MALE_PATTERNS.test(v.name));
  if (!candidates.length) return null;
  const matchers = [
    (v) => /neerja/i.test(v.name),
    (v) => /heera/i.test(v.name),
    (v) => /google english india/i.test(v.name),
    (v) => /google uk english female/i.test(v.name),
    (v) => /zira/i.test(v.name),
    (v) => /aria/i.test(v.name),
    (v) => /en-in/i.test(v.lang || "") && /female|woman/i.test(v.name),
    (v) => FEMALE_PATTERNS.test(v.name),
  ];
  for (const match of matchers) {
    const found = candidates.find(match);
    if (found) return found;
  }
  const en = candidates.find((v) => v.lang?.toLowerCase().startsWith("en"));
  return en || null;
}

function getStoredVoiceEnabled() {
  try {
    const raw = localStorage.getItem(VOICE_ENABLED_KEY);
    if (raw === null) return true;
    return raw === "true";
  } catch {
    return true;
  }
}

export function useSpeech(script) {
  const [supported, setSupported] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(getStoredVoiceEnabled);
  const mutedRef = useRef(false);
  const speakingRef = useRef(false);
  const enabledRef = useRef(getStoredVoiceEnabled());

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    window.speechSynthesis.getVoices();
    const load = () => window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    load();
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", load);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    speakingRef.current = false;
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    ({ onEnd } = {}) => {
      if (!supported || mutedRef.current || speakingRef.current || !enabledRef.current) return;
      const synth = window.speechSynthesis;
      const utterance = new SpeechSynthesisUtterance(script);
      const voice = pickFemaleVoice(synth.getVoices?.() || []);
      if (voice) utterance.voice = voice;
      utterance.lang = "en-IN";
      utterance.rate = 0.98;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onend = () => {
        speakingRef.current = false;
        setSpeaking(false);
        onEnd?.();
      };
      utterance.onerror = () => {
        speakingRef.current = false;
        setSpeaking(false);
        onEnd?.();
      };
      speakingRef.current = true;
      synth.speak(utterance);
      setSpeaking(true);
    },
    [script, supported]
  );

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      mutedRef.current = next;
      if (next) stop();
      return next;
    });
  }, [stop]);

  const enableVoice = useCallback(() => {
    try {
      localStorage.setItem(VOICE_ENABLED_KEY, "true");
    } catch {
      /* ignore storage errors */
    }
    enabledRef.current = true;
    setVoiceEnabled(true);
  }, []);

  const disableVoice = useCallback(() => {
    stop();
    try {
      localStorage.setItem(VOICE_ENABLED_KEY, "false");
    } catch {
      /* ignore storage errors */
    }
    enabledRef.current = false;
    setVoiceEnabled(false);
  }, [stop]);

  return {
    supported,
    speaking,
    muted,
    voiceEnabled,
    speak,
    stop,
    toggleMute,
    enableVoice,
    disableVoice,
  };
}
