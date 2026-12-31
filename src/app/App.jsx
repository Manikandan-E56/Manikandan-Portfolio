import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { BiLogoGmail } from "react-icons/bi";
import { SiLeetcode } from "react-icons/si";
import { HiArrowRight, HiDownload, HiArrowUp } from "react-icons/hi";
import { HiOutlineMapPin, HiOutlineSparkles } from "react-icons/hi2";

import NavBar from "./NavBar";
import About from "./About";
import Projects from "./Projects";
import Certification from "./Certification";
import Achievements from "./Achievements";
import Contact from "./Contact";

import profileImg from "../assets/Profile.png";

const roles = [
  "Full Stack Engineer",
  "AI/ML Specialist",
  "Frontend Developer",
  "UI/UX Enthusiast",
  "React Specialist",
];
const cv ="https://drive.google.com/file/d/1Ngk6DlvAWnhctqdNno3Sxof1EBjMvXVp/view?usp=sharing"
function Typewriter() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (paused) {
      timeout = setTimeout(() => {
        setPaused(false);
        setDeleting(true);
      }, 1700);
      return () => clearTimeout(timeout);
    }

    if (!deleting) {
      if (displayed.length < current.length) {
        timeout = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          65
        );
      } else {
        setPaused(true);
      }
    } else if (displayed.length > 0) {
      timeout = setTimeout(
        () => setDisplayed(displayed.slice(0, -1)),
        36
      );
    } else {
      setDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, paused]);

  return (
    <span className="inline-flex items-center font-mono text-base sm:text-lg text-indigo-300">
      <span className="text-slate-500 mr-2 select-none">$</span>
      <span>{displayed}</span>
      <span className="typewriter-cursor" />
    </span>
  );
}

function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setWidth(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <div id="scroll-progress" style={{ width: `${width}%` }} />;
}

function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.left = `${e.clientX}px`;
        ref.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return <div id="cursor-glow" ref={ref} className="hidden md:block" />;
}

const socials = [
  {
    Icon: AiFillGithub,
    href: "https://github.com/manikandan-e56",
    label: "GitHub",
  },
  {
    Icon: AiFillLinkedin,
    href: "https://www.linkedin.com/in/manikandan-e-manie/",
    label: "LinkedIn",
  },
  {
    Icon: SiLeetcode,
    href: "https://leetcode.com/u/manikandan-e/",
    label: "LeetCode",
  },
  {
    Icon: BiLogoGmail,
    href: "mailto:emanigandan58@gmail.com",
    label: "Email",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 relative selection:bg-indigo-500/30">
      <ScrollProgress />
      <CursorGlow />
      <NavBar />

      <main>
        {/* ── Hero Section ── */}
        <section
          id="Home"
          className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-24 lg:pb-16 overflow-hidden"
        >
          {/* Architectural Grid Backdrop */}
          <div
            className="absolute inset-0 bg-architectural-grid pointer-events-none"
            style={{
              maskImage:
                "radial-gradient(ellipse 80% 65% at 50% 40%, black 30%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 65% at 50% 40%, black 30%, transparent 100%)",
            }}
          />

          {/* Subtle Ambient Gradient Glow */}
          <div
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full pointer-events-none opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(99, 102, 241, 0.16) 0%, rgba(34, 211, 238, 0.08) 45%, transparent 75%)",
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-7">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-xs font-medium text-slate-300 tracking-wide">
                  Available for full-time & freelance roles
                </span>
              </div>

              <h1
                className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.06] mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="block text-slate-400 text-xl sm:text-2xl font-medium tracking-normal mb-2">
                  Hello, I&apos;m
                </span>
                <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  Manikandan E
                </span>
              </h1>

              <div className="mb-6 h-8 flex items-center justify-center lg:justify-start">
                <Typewriter />
              </div>

              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
                An AI/ML Specialist and Full Stack Developer focused on building
                intelligent, clean, and scalable web applications—combining
                applied machine learning, LLM workflows, and thoughtful UI
                engineering with dependable backend architecture.
              </p>

              {/* CTA Group */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-10">
                <a
                  href={cv}
                  download="Manikandan_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-semibold"
                >
                  <HiDownload size={16} />
                  <span>Download CV</span>
                </a>
                <a
                  href="#Projects"
                  className="btn-secondary w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-semibold"
                >
                  <span>View Selected Work</span>
                  <HiArrowRight size={15} />
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                  Connect
                </span>
                <div className="h-px w-6 bg-white/10 mr-1" />
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.08] hover:border-indigo-400/40 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right Portrait Studio Card */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[340px]">
                {/* Ambient backlight behind card */}
                <div
                  className="absolute -inset-4 rounded-3xl blur-2xl opacity-45 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(99, 102, 241, 0.35), rgba(34, 211, 238, 0.25))",
                  }}
                />

                {/* Studio Frame */}
                <div className="relative bento-card rounded-3xl p-3 overflow-hidden">
                  {/* Top Window Header */}
                  <div className="flex items-center justify-between px-2.5 pb-3 pt-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1">
                      <HiOutlineSparkles className="text-indigo-400" size={12} />
                      profile.tsx
                    </span>
                  </div>

                  {/* Portrait Container */}
                  <div className="relative rounded-2xl overflow-hidden bg-slate-200 aspect-[4/4.4] group">
                    <img
                      src={profileImg}
                      alt="Manikandan E portrait"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {/* Soft vignette & bottom fade for seamless dark integration */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(7, 9, 14, 0.92) 0%, rgba(7, 9, 14, 0.25) 35%, transparent 65%)",
                        boxShadow: "inset 0 0 40px rgba(7, 9, 14, 0.22)",
                      }}
                    />

                    {/* Embedded Card Caption */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white leading-tight">
                          Manikandan E
                        </p>
                        <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                          <HiOutlineMapPin size={12} className="text-cyan-400" />
                          Bengaluru, India
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/10 backdrop-blur-md border border-white/15 text-indigo-200">
                        7+ Projects
                      </span>
                    </div>
                  </div>

                  {/* Bottom Spec Strip */}
                  <div className="grid grid-cols-3 gap-2 pt-3 px-1">
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] py-2 px-2.5 text-center">
                      <p className="text-xs font-bold text-white">React</p>
                      <p className="text-[10px] text-slate-400">Frontend</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] py-2 px-2.5 text-center">
                      <p className="text-xs font-bold text-white">.NET / Node</p>
                      <p className="text-[10px] text-slate-400">Backend</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.05] py-2 px-2.5 text-center">
                      <p className="text-xs font-bold text-white">250+</p>
                      <p className="text-[10px] text-slate-400">DSA Solved</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Minimal Scroll Cue */}
          <a
            href="#About"
            aria-label="Scroll to About section"
            className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em]">
              Scroll
            </span>
            <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center p-1">
              <motion.span
                animate={{ y: [0, 11, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-1.5 rounded-full bg-indigo-400"
              />
            </div>
          </a>
        </section>

        {/* ── About ── */}
        <section
          id="About"
          className="py-24 lg:py-32 relative border-t border-white/[0.05]"
        >
          <About />
        </section>

        {/* ── Projects ── */}
        <section
          id="Projects"
          className="py-24 lg:py-32 relative border-t border-white/[0.05]"
        >
          <Projects />
        </section>

        {/* ── Certifications ── */}
        <section
          id="Certification"
          className="py-24 lg:py-32 relative border-t border-white/[0.05]"
        >
          <Certification />
        </section>

        {/* ── Achievements ── */}
        <section
          id="Achievements"
          className="py-24 lg:py-32 relative border-t border-white/[0.05]"
        >
          <Achievements />
        </section>

        {/* ── Contact ── */}
        <section
          id="Contact"
          className="py-24 lg:py-32 relative border-t border-white/[0.05]"
        >
          <Contact />
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.06] bg-[#05070b]">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-xs font-bold text-white">
              M
            </span>
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} Manikandan E. Built with React &amp; Tailwind CSS.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-slate-500 hover:text-slate-200 transition-colors"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="#Home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
            >
              <span>Top</span>
              <HiArrowUp size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
