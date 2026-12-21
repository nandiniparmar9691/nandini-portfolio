import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { navLinks, personalInfo } from "../data/portfolioData";
import { smoothScroll } from "../utils/scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { activeSection } = useApp();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="absolute inset-0 border-b border-[#2A2A2A] bg-[#000000]/80 backdrop-blur-xl" />

      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => { smoothScroll(e, "#home"); setOpen(false); }}
          className="text-lg font-bold tracking-tight"
        >
          {personalInfo.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className={`text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1)
                  ? "text-white"
                  : "text-[#BDBDBD] hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            download="Nandini_Parmar_Resume.pdf"
            className="flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-white/5 px-4 py-2 text-sm font-medium transition-all hover:bg-white/10"
          >
            <FiDownload className="text-xs" /> Resume
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2A2A] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 border-b border-[#2A2A2A] bg-[#000000] px-4 pb-6 pt-2 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => { smoothScroll(e, link.href); setOpen(false); }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "bg-white/10 text-white"
                    : "text-[#BDBDBD] hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href={personalInfo.resumeUrl}
              download="Nandini_Parmar_Resume.pdf"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#2A2A2A] bg-white/5 px-4 py-3 text-sm font-medium transition-all hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              <FiDownload className="text-xs" /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
