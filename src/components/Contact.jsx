import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiArrowRight } from "react-icons/fi";
import { personalInfo, socialLinks } from "../data/portfolioData";
import { fadeUp, staggerContainer, staggerItem } from "../animations/index";

export default function Contact() {
  const contactDetails = [
    { icon: FiMail, label: "Email", value: socialLinks.email, href: `mailto:${socialLinks.email}` },
    { icon: FiMapPin, label: "Location", value: personalInfo.location, href: null },
    { icon: FiGithub, label: "GitHub", value: "github.com/nandiniparmar9691", href: socialLinks.github },
    { icon: FiLinkedin, label: "LinkedIn", value: "linkedin.com/in/nandiniparmar17", href: socialLinks.linkedin },
  ];

  const actions = [
    { label: "Email Me", href: `mailto:${socialLinks.email}`, primary: true },
    { label: "View GitHub", href: socialLinks.github, primary: false },
    { label: "Connect on LinkedIn", href: socialLinks.linkedin, primary: false },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="mb-2 text-sm font-medium tracking-widest text-[#BDBDBD] uppercase">
            Get in Touch
          </p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="mt-4 text-base leading-relaxed text-[#BDBDBD]">
            I'm currently open to full-time opportunities, freelance projects, and
            collaborations. Feel free to reach out through email or connect with me
            on LinkedIn. I'd be happy to discuss opportunities, collaborate on
            exciting projects, or answer any questions.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {contactDetails.map((detail) => (
            <motion.div
              key={detail.label}
              variants={staggerItem}
              className="glass rounded-2xl p-6 text-center transition-all hover:border-white/20"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#2A2A2A] bg-white/5">
                <detail.icon className="text-xl text-white" />
              </div>
              <div className="mb-1 text-xs uppercase tracking-widest text-[#666]">
                {detail.label}
              </div>
              {detail.href ? (
                <a
                  href={detail.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-sm text-white transition-colors hover:text-[#BDBDBD]"
                >
                  {detail.value}
                </a>
              ) : (
                <span className="break-words text-sm text-white">{detail.value}</span>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all sm:text-base ${
                action.primary
                  ? "bg-white text-black hover:bg-white/90"
                  : "border border-[#2A2A2A] bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              {action.label} <FiArrowRight />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
