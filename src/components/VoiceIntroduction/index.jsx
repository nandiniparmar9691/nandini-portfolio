import { useEffect, useState } from "react";
import VoicePopup from "./VoicePopup";
import FloatingVoiceButton from "./FloatingVoiceButton";
import { useSpeech } from "./useSpeech";

const STORAGE_KEY = "nandini-portfolio-intro-seen";

const introScript =
  "Hello! I'm Nandini Parmar, a Full Stack Developer. Welcome to my portfolio. Feel free to explore my projects, skills, and experience. Thank you for visiting!";

export default function VoiceIntroduction() {
  const [popupOpen, setPopupOpen] = useState(false);
  const {
    supported,
    speaking,
    muted,
    voiceEnabled,
    speak,
    stop,
    toggleMute,
    enableVoice,
    disableVoice,
  } = useSpeech(introScript);

  useEffect(() => {
    if (!supported || !voiceEnabled) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      setPopupOpen(true);
    } catch {
      /* ignore storage errors */
    }
  }, [supported, voiceEnabled]);

  const handleHearIntro = () => {
    speak({
      onEnd: () => {
        sessionStorage.setItem(STORAGE_KEY, "1");
        setPopupOpen(false);
      },
    });
  };

  const handleSkip = () => {
    stop();
    sessionStorage.setItem(STORAGE_KEY, "1");
    setPopupOpen(false);
  };

  const handleReplay = () => {
    if (speaking) {
      stop();
      return;
    }
    speak();
  };

  const handleDisableVoice = () => {
    stop();
    disableVoice();
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
    setPopupOpen(false);
  };

  if (!supported) return null;

  return (
    <>
      <VoicePopup
        open={popupOpen}
        speaking={speaking}
        muted={muted}
        onHearIntro={handleHearIntro}
        onSkip={handleSkip}
        onToggleMute={toggleMute}
      />
      {!popupOpen && (
        <FloatingVoiceButton
          speaking={speaking}
          muted={muted}
          voiceEnabled={voiceEnabled}
          onReplay={handleReplay}
          onEnable={enableVoice}
          onDisable={handleDisableVoice}
        />
      )}
    </>
  );
}
