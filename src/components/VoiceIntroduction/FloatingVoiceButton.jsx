import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMic, FiMoreVertical, FiVolume2, FiVolumeX, FiX } from "react-icons/fi";

export default function FloatingVoiceButton({
  speaking,
  muted,
  voiceEnabled,
  onReplay,
  onEnable,
  onDisable,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleMainClick = () => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }
    if (voiceEnabled) {
      onReplay();
    } else {
      setMenuOpen(true);
    }
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMenuOpen((o) => !o);
  };

  const showMutedIcon = !voiceEnabled || muted;

  return (
    <div className="fixed right-6 bottom-6 z-40 flex items-center gap-2">
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute right-0 bottom-full z-50 mb-3 w-56 overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#181818]/95 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-md"
            >
              {voiceEnabled ? (
                <MenuButton
                  icon={<FiVolumeX className="text-base" />}
                  label="Turn Off Voice"
                  onClick={() => {
                    onDisable();
                    setMenuOpen(false);
                  }}
                />
              ) : (
                <MenuButton
                  icon={<FiVolume2 className="text-base" />}
                  label="Enable Voice"
                  onClick={() => {
                    onEnable();
                    setMenuOpen(false);
                  }}
                />
              )}
              {voiceEnabled && (
                <MenuButton
                  icon={<FiMic className="text-base" />}
                  label="Replay Introduction"
                  onClick={() => {
                    onReplay();
                    setMenuOpen(false);
                  }}
                />
              )}
              <MenuButton
                icon={<FiX className="text-base" />}
                label="Close"
                onClick={() => setMenuOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ opacity: { duration: 0.4, delay: 0.7 }, scale: { duration: 0.4, delay: 0.7 } }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setMenuOpen((o) => !o)}
        className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#181818] text-[#BDBDBD] shadow-[0_0_20px_rgba(255,255,255,0.05)] backdrop-blur-md"
        aria-label="Voice Settings"
      >
        <FiMoreVertical className="text-base" />
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#2A2A2A] bg-[#181818] px-3 py-1.5 text-xs text-[#BDBDBD] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Voice Settings
        </span>
      </motion.button>

      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.4, delay: 0.6 },
          scale: { duration: 0.4, delay: 0.6 },
          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleMainClick}
        onContextMenu={handleContextMenu}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#181818] text-white shadow-[0_0_30px_rgba(255,255,255,0.08)] backdrop-blur-md"
        aria-label={voiceEnabled ? "Hear My Introduction" : "Voice Disabled"}
      >
        {speaking && voiceEnabled && (
          <span className="absolute inset-0 animate-ping rounded-full bg-white/10" />
        )}

        <span className="relative z-10 flex items-center justify-center">
          {showMutedIcon ? (
            <FiVolumeX className="text-lg text-[#BDBDBD]" />
          ) : speaking ? (
            <FiVolume2 className="animate-pulse text-lg" />
          ) : (
            <FiMic className="text-lg" />
          )}
        </span>

        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#2A2A2A] bg-[#181818] px-3 py-1.5 text-xs text-[#BDBDBD] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {voiceEnabled ? "Hear My Introduction" : "Voice Disabled"}
        </span>
      </motion.button>
    </div>
  );
}

function MenuButton({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#BDBDBD] transition-colors duration-200 hover:bg-white/5 hover:text-white"
    >
      <span className="flex items-center justify-center">{icon}</span>
      {label}
    </button>
  );
}
