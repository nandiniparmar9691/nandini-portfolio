import { motion, AnimatePresence } from "framer-motion";
import { FiMic, FiVolume2, FiVolumeX } from "react-icons/fi";

export default function VoicePopup({ open, speaking, muted, onHearIntro, onSkip, onToggleMute }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="glass relative w-full max-w-md rounded-2xl p-8 text-center shadow-[0_0_60px_rgba(255,255,255,0.06)]"
          >
            <button
              onClick={onToggleMute}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-[#2A2A2A] bg-white/5 text-[#BDBDBD] transition-colors hover:text-white"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? <FiVolumeX /> : <FiVolume2 />}
            </button>

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#2A2A2A] bg-white/5">
              <FiMic className="text-2xl text-white" />
            </div>

            <p className="mb-1 text-sm font-medium uppercase tracking-widest text-[#BDBDBD]">
              👋 Welcome to My Portfolio
            </p>
            <h2 className="text-3xl font-bold">Hello!</h2>
            <p className="mt-1 text-lg text-[#BDBDBD]">I'm Nandini Parmar.</p>
            <p className="mt-5 mb-7 text-sm leading-relaxed text-[#BDBDBD]">
              Click below to hear a short introduction about me.
            </p>

            <button
              onClick={onHearIntro}
              disabled={muted}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-white/90 disabled:opacity-50"
            >
              <FiMic /> {speaking ? "Playing..." : "🎤 Hear My Introduction"}
            </button>
            <button
              onClick={onSkip}
              className="mt-3 w-full rounded-xl border border-[#2A2A2A] px-6 py-3 text-sm font-medium text-[#BDBDBD] transition-all hover:border-white hover:text-white"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
