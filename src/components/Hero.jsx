import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";
import { personalInfo } from "../data/portfolioData";
import { fadeUp, slideLeft, slideRight } from "../animations/index";
import { smoothScroll } from "../utils/scroll";

const floatingIcons = [
  { name: "React", icon: "⚛️", x: "10%", y: "20%", delay: 0 },
  { name: "Node.js", icon: "🟢", x: "85%", y: "15%", delay: 0.3 },
  { name: "MongoDB", icon: "🍃", x: "5%", y: "70%", delay: 0.6 },
  { name: "JavaScript", icon: "🟨", x: "90%", y: "65%", delay: 0.9 },
  { name: "Git", icon: "🔀", x: "15%", y: "85%", delay: 1.2 },
  { name: "Tailwind CSS", icon: "🌊", x: "80%", y: "80%", delay: 1.5 },
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef(null);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      {floatingIcons.map((item) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 + item.delay, duration: 0.5 }}
          className="pointer-events-none absolute hidden text-2xl md:block"
          style={{ left: item.x, top: item.y }}
        >
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
            className="block"
          >
            {item.icon}
          </motion.span>
        </motion.div>
      ))}

      <div className="section-container z-10 flex flex-col items-center gap-16 lg:flex-row lg:justify-between">
        <motion.div
          variants={slideLeft}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-center lg:text-left"
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mb-2 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div variants={fadeUp} className="mb-4 h-10">
            <span className="text-xl font-medium text-[#BDBDBD] sm:text-2xl md:text-3xl">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "Frontend Engineer",
                  2000,
                  "UI/UX Enthusiast",
                  2000,
                ]}
                wrapper="span"
                repeat={Infinity}
                speed={50}
                deletionSpeed={40}
              />
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mb-8 text-base leading-relaxed text-[#BDBDBD] sm:text-lg"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <a
              href={personalInfo.resumeUrl}
              download="Nandini_Parmar_Resume.pdf"
              className="flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 sm:text-base"
            >
              <FiDownload /> Resume
            </a>
            <a
              href="#projects"
              onClick={(e) => smoothScroll(e, "#projects")}
              className="rounded-xl border border-white bg-white px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-white/90 sm:text-base"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => smoothScroll(e, "#contact")}
              className="rounded-xl border border-[#2A2A2A] px-6 py-3 text-sm font-medium text-[#BDBDBD] transition-all hover:border-white hover:text-white sm:text-base"
            >
              Hire Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={slideRight}
          initial="hidden"
          animate="visible"
          className="shrink-0"
        >
          <div className="relative mx-auto h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80">
            <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl" />
            <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#2A2A2A] bg-[#111111]">
              {imgError ? (
                <div className="flex h-full w-full items-center justify-center text-6xl font-bold text-white/20">
                  {personalInfo.initials}
                </div>
              ) : (
                <img
                  ref={imgRef}
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="h-full w-full object-cover"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={() => {
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-[#BDBDBD] transition-colors hover:text-white md:block"
        aria-label="Scroll down"
      >
        <FiArrowDown className="text-xl" />
      </motion.button>
    </section>
  );
}
