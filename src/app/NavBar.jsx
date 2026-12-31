import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt4, HiX, HiDownload } from "react-icons/hi";


const navLinks = [
  { name: "Home", href: "#Home", id: "Home" },
  { name: "About", href: "#About", id: "About" },
  { name: "Projects", href: "#Projects", id: "Projects" },
  { name: "Certifications", href: "#Certification", id: "Certification" },
  { name: "Achievements", href: "#Achievements", id: "Achievements" },
  { name: "Contact", href: "#Contact", id: "Contact" },
];

const cv ='https://drive.google.com/file/d/1Ngk6DlvAWnhctqdNno3Sxof1EBjMvXVp/view?usp=sharing'
export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 pointer-events-auto">
        {/* Brand Pill */}
        <a
          href="#Home"
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full transition-all duration-300 border ${
            scrolled
              ? "bg-[#0c1018]/85 border-white/10 shadow-lg shadow-black/40 backdrop-blur-xl"
              : "bg-[#0c1018]/50 border-white/[0.06] backdrop-blur-md"
          }`}
        >
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white shadow-inner">
            M
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100">
            Manikandan<span className="text-indigo-400">.</span>
          </span>
        </a>

        {/* Desktop Floating Navigation */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full transition-all duration-300 border ${
            scrolled
              ? "bg-[#0c1018]/85 border-white/10 shadow-xl shadow-black/50 backdrop-blur-xl"
              : "bg-[#0c1018]/55 border-white/[0.07] backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/10"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={cv}
            download="Manikandan_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-indigo-500/90 hover:bg-indigo-500 border border-indigo-400/30 shadow-lg shadow-indigo-500/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            <HiDownload size={14} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center bg-[#0c1018]/85 border border-white/10 text-slate-200 backdrop-blur-xl hover:border-white/20 transition-colors cursor-pointer"
          >
            {isOpen ? <HiX size={18} /> : <HiMenuAlt4 size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden max-w-6xl mx-auto mt-3 p-3 rounded-2xl bg-[#0c1018]/95 border border-white/10 backdrop-blur-2xl shadow-2xl pointer-events-auto"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25"
                          : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 pt-3 border-t border-white/[0.06] sm:hidden">
              <a
                href={cv}
                download="Manikandan_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full btn-primary py-2.5 rounded-xl text-xs font-semibold"
              >
                <HiDownload size={14} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
