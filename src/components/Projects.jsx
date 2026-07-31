import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiX } from "react-icons/fi";
import { projectsData } from "../data/portfolioData";
import { fadeUp, staggerContainer, staggerItem } from "../animations/index";

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2A2A2A] bg-[#111111] p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-[#2A2A2A] text-[#BDBDBD] transition-colors hover:text-white"
        >
          <FiX />
        </button>

        <div className="mb-6 overflow-hidden rounded-xl">
          <img
            src={project.image}
            alt={project.title}
            className="h-48 w-full object-cover sm:h-64"
          />
        </div>

        <h3 className="mb-2 text-xl font-bold sm:text-2xl">{project.title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-[#BDBDBD]">{project.description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[#2A2A2A] bg-white/5 px-3 py-1 text-xs text-[#BDBDBD]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border border-[#2A2A2A] bg-white/5 px-5 py-2.5 text-sm font-medium transition-all hover:bg-white/10"
          >
            <FiGithub /> Source Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-white/90"
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
            Featured Work
          </p>
          <h2 className="section-title">My Projects</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className="group cursor-pointer"
              onClick={() => setSelected(project)}
            >
              <div className="overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#181818] transition-all hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                <div className="relative h-44 overflow-hidden sm:h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-base font-semibold">{project.title}</h3>
                  <p className="mb-3 line-clamp-2 text-sm text-[#BDBDBD]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#2A2A2A] bg-white/5 px-2.5 py-0.5 text-[10px] text-[#BDBDBD]"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[10px] text-[#666]">+{project.tech.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
