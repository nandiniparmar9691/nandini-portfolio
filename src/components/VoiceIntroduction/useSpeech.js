import { useCallback, useEffect, useRef, useState } from "react";

const VOICE_ENABLED_KEY = "voiceEnabled";

function pickFemaleVoice() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return null;
  const preferred = voices.find(
    (v) => /female|samantha|google uk english female|zira|microsoft zira/i.test(v.name)
  );
  const en = voices.find((v) => v.lang?.toLowerCase().startsWith("en"));
  return preferred || en || voices[0];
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
      const voice = pickFemaleVoice();
      if (voice) utterance.voice = voice;
      utterance.lang = "en-US";
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.onend = () => {
        speakingRef.current = false;
        setSpeaking(false);
        onEnd?.();
      };
      utterance.onerror = () => {
        speakingRef.current = false;
        setSpeaking(false);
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
