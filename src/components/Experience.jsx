import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { experienceData } from "../data/portfolioData";
import { fadeUp, timelineItem } from "../animations/index";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
            Career Journey
          </p>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[23px] top-2 h-[calc(100%-16px)] w-[2px] bg-[#2A2A2A]" />

          {experienceData.map((exp, i) => (
            <motion.div
              key={exp.id}
              variants={timelineItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={i}
              className="relative mb-10 pl-16 last:mb-0"
            >
              <div className="absolute left-[14px] top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#2A2A2A] bg-[#000000]">
                <div className="h-[6px] w-[6px] rounded-full bg-white" />
              </div>

              <div className="rounded-2xl border border-[#2A2A2A] bg-[#181818] p-5 transition-all hover:border-white/20 sm:p-6">
                <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                      <FiBriefcase className="text-sm text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold sm:text-lg">{exp.role}</h3>
                      <span className="text-sm text-[#BDBDBD]">
                        {exp.company} &middot; {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="mt-1 shrink-0 text-xs text-[#666] sm:mt-0">
                    {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ""}
                  </span>
                </div>

                <ul className="mb-3 space-y-1.5 pl-10">
                  {exp.responsibilities.map((resp, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-sm leading-relaxed text-[#BDBDBD]"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#666]" />
                      {resp}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pl-10">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#2A2A2A] bg-white/5 px-2.5 py-0.5 text-[11px] text-[#BDBDBD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
