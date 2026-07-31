import { motion } from "framer-motion";
import { FiBook } from "react-icons/fi";
import { educationData } from "../data/portfolioData";
import { fadeUp, timelineItem } from "../animations/index";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
            Academic Background
          </p>
          <h2 className="section-title">Education</h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[23px] top-2 h-[calc(100%-16px)] w-[2px] bg-[#2A2A2A]" />

          {educationData.map((edu, i) => (
            <motion.div
              key={edu.id}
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
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                    <FiBook className="text-sm text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold sm:text-lg">{edu.degree}</h3>
                    <span className="text-sm text-[#BDBDBD]">
                      {edu.school} &middot; {edu.location}
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex gap-4 pl-[52px] text-sm text-[#666]">
                  <span>{edu.year}</span>
                  <span>CGPA: {edu.cgpa}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
