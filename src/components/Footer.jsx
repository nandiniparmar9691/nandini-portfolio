import { FiGithub, FiLinkedin, FiHeart } from "react-icons/fi";
import { socialLinks } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-[#2A2A2A] py-8">
      <div className="section-container">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="flex items-center gap-1 text-sm text-[#666]">
            &copy; {new Date().getFullYear()} Nandini Parmar. Made with
            <FiHeart className="text-white" /> using React & Tailwind.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#666] transition-colors hover:text-white"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#666] transition-colors hover:text-white"
            >
              <FiLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
