import { motion } from "framer-motion";
import { FiCode, FiMonitor, FiServer, FiDatabase, FiLock, FiTool } from "react-icons/fi";
import { skillsData } from "../data/portfolioData";
import { fadeUp, staggerContainer, staggerItem, scaleUp } from "../animations/index";

const iconMap = {
  "Programming Languages": FiCode,
  "Frontend Development": FiMonitor,
  "Backend Development": FiServer,
  Databases: FiDatabase,
  "Core Concepts": FiLock,
  "Tools & Platforms": FiTool,
};

function SkillCard({ category, items }) {
  const Icon = iconMap[category] || FiCode;
  return (
    <motion.div
      variants={scaleUp}
      className="group relative rounded-2xl border border-[#2A2A2A] bg-[#181818] p-6 transition-all hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.03), transparent 40%)",
        }}
      />
      <div className="relative z-10">
        <div className="mb-4 text-2xl"><Icon /></div>
        <h3 className="mb-4 text-base font-semibold">{category}</h3>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.name}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-[#BDBDBD]">{item.name}</span>
                <span className="text-[#888]">{item.level}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-[#2A2A2A]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="h-full rounded-full bg-white"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
            Skills & Expertise
          </p>
          <h2 className="section-title">My Tech Stack</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillsData.map((group) => (
            <SkillCard key={group.category} category={group.category} items={group.items} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
