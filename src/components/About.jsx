import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { personalInfo, counters } from "../data/portfolioData";
import { fadeUp, staggerContainer, staggerItem } from "../animations/index";
import { useCountUp } from "../hooks/index";

function AnimatedCounter({ target, label, suffix }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const count = useCountUp(target, 2000, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold sm:text-4xl">
        {count}{suffix}
      </div>
      <div className="mt-1 text-sm text-[#BDBDBD]">{label}</div>
    </div>
  );
}

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center gap-16 lg:flex-row"
        >
          <motion.div variants={staggerItem} className="shrink-0">
            <div className="relative mx-auto h-64 w-64 sm:h-72 sm:w-72">
              <div className="absolute -inset-4 rounded-2xl bg-white/5 blur-2xl" />
              <div className="h-full w-full overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#111111]">
                {imgError ? (
                  <div className="flex h-full w-full items-center justify-center bg-[#111111] text-5xl font-bold text-white/10">
                    {personalInfo.initials}
                  </div>
                ) : (
                  <img
                    src="/nandini1.png"
                    alt={personalInfo.name}
                    className="h-full w-full object-cover"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerItem} className="max-w-xl">
            <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
              About Me
            </p>
            <h2 className="mb-6 section-title">
              Turning ideas into <span className="text-white">digital experiences</span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#BDBDBD]">
              <p>{personalInfo.bio}</p>
              <p>
                I specialize in building full-stack MERN applications with secure
                JWT authentication, role-based access control, and RESTful APIs,
                integrating third-party and Generative AI services.
              </p>
            </div>
            <a
              href={personalInfo.resumeUrl}
              download="Nandini_Parmar_Resume.pdf"
              className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-white/5 px-6 py-3 text-sm font-medium transition-all hover:bg-white/10"
            >
              <FiDownload /> Download Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-3 gap-8 rounded-2xl border border-[#2A2A2A] bg-[#111111] px-6 py-10 sm:px-12"
        >
          {counters.map((c) => (
            <AnimatedCounter key={c.label} target={c.value} label={c.label} suffix={c.suffix} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
