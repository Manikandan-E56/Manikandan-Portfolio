import { useState } from "react";
import { motion } from "framer-motion";
import { FaBootstrap, FaReact, FaMobileAlt } from "react-icons/fa";
import { BsGithub, BsPuzzle, BsStars } from "react-icons/bs";
import { SiBattledotnet, SiFigma, SiOpenai, SiPython, SiTensorflow } from "react-icons/si";
import { RiRobot2Line } from "react-icons/ri";
import {
  TbBrain,
  TbDatabaseSearch,
  TbNetwork,
  TbTerminal2,
  TbVectorBezier,
} from "react-icons/tb";
import { AiFillHtml5 } from "react-icons/ai";
import {
  BiLogoCss3,
  BiLogoJavascript,
  BiLogoJava,
  BiLogoMongodb,
  BiLogoPostgresql,
  BiLogoNodejs,
} from "react-icons/bi";
import {
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlineAcademicCap,
  HiOutlineClock,
} from "react-icons/hi2";

const skills = [
  { name: "Machine Learning", category: "AI & ML", icon: SiTensorflow, color: "#fb923c" },
  { name: "LLM APIs", category: "AI & ML", icon: SiOpenai, color: "#10b981" },
  { name: "Prompt Engineering", category: "AI & ML", icon: TbTerminal2, color: "#818cf8" },
  { name: "RAG Pipelines", category: "AI & ML", icon: TbDatabaseSearch, color: "#22d3ee" },
  { name: "AI Agents & MCP", category: "AI & ML", icon: RiRobot2Line, color: "#a855f7" },
  { name: "LangChain", category: "AI & ML", icon: TbNetwork, color: "#34d399" },
  { name: "Vector DBs", category: "AI & ML", icon: TbVectorBezier, color: "#f472b6" },
  { name: "Python", category: "AI & ML", icon: SiPython, color: "#facc15" },
  { name: "Generative AI", category: "AI & ML", icon: TbBrain, color: "#38bdf8" },
  { name: "HTML 5", category: "Frontend", icon: AiFillHtml5, color: "#f97316" },
  { name: "CSS", category: "Frontend", icon: BiLogoCss3, color: "#3b82f6" },
  { name: "JavaScript", category: "Frontend", icon: BiLogoJavascript, color: "#eab308" },
  { name: "React", category: "Frontend", icon: FaReact, color: "#06b6d4" },
  { name: "Bootstrap", category: "Frontend", icon: FaBootstrap, color: "#8b5cf6" },
  { name: "Responsive", category: "Frontend", icon: FaMobileAlt, color: "#94a3b8" },
  { name: "Node.js", category: "Backend & Data", icon: BiLogoNodejs, color: "#22c55e" },
  { name: "Java", category: "Backend & Data", icon: BiLogoJava, color: "#ef4444" },
  { name: "Dotnet", category: "Backend & Data", icon: SiBattledotnet, color: "#a855f7" },
  { name: "MongoDB", category: "Backend & Data", icon: BiLogoMongodb, color: "#16a34a" },
  { name: "PostgreSQL", category: "Backend & Data", icon: BiLogoPostgresql, color: "#60a5fa" },
  { name: "GitHub", category: "Tools & Craft", icon: BsGithub, color: "#e2e8f0" },
  { name: "Figma", category: "Tools & Craft", icon: SiFigma, color: "#fb7185" },
  { name: "Problem Solving", category: "Tools & Craft", icon: BsPuzzle, color: "#4ade80" },
  { name: "Vibe Coding", category: "Tools & Craft", icon: BsStars, color: "#fde047" },
];

const skillCategories = [
  "All",
  "AI & ML",
  "Frontend",
  "Backend & Data",
  "Tools & Craft",
];

const stats = [
  { value: "7+", label: "Projects Built", icon: HiOutlineCodeBracket },
  { value: "20+", label: "Skills Mastered", icon: HiOutlineCpuChip },
  { value: "7", label: "Certifications", icon: HiOutlineAcademicCap },
  { value: "1+", label: "Years Experience", icon: HiOutlineClock },
];

export default function About() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="mb-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
          01 / About Me
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Engineering with clarity &amp; craft.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Background, focus areas, and the technical stack I use to build
            dependable web applications.
          </p>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 bento-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-6">
              <span>&lt;GetToKnowMe /&gt;</span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-5">
              I am a motivated and passionate{" "}
              <span className="text-white font-semibold">
                Full Stack Developer &amp; AI/ML Specialist
              </span>{" "}
              focused on building intelligent, scalable, and user-friendly web
              applications. I combine hands-on experience in{" "}
              <span className="text-indigo-300 font-medium">
                React, ASP.NET Core, Node.js, JavaScript, HTML,
              </span>{" "}
              and{" "}
              <span className="text-indigo-300 font-medium">CSS</span> with
              applied{" "}
              <span className="text-cyan-300 font-medium">
                AI/ML, LLM workflows, and RAG pipelines
              </span>{" "}
              to deliver responsive interfaces backed by smart, reliable systems.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-400">
              I am continuously strengthening my algorithmic problem-solving,
              model integration, and system design skills. Eager to adopt
              emerging AI and web technologies, my goal is to ship impactful,
              production-ready intelligent software.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-2.5">
            {["Open to Work", "Full-Time", "Freelance"].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full font-medium bg-white/[0.04] border border-white/[0.08] text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stats Bento 2x2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-5 grid grid-cols-2 gap-4"
        >
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="bento-card rounded-3xl p-6 flex flex-col justify-between group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-indigo-400 group-hover:text-cyan-300 group-hover:border-indigo-400/30 transition-colors">
                <Icon size={20} />
              </div>
              <div className="mt-6">
                <p
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {value}
                </p>
                <p className="text-xs font-medium text-slate-400 mt-1">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Skills Bento */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="lg:col-span-12 bento-card rounded-3xl p-7 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Technical Stack &amp; Capabilities
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                AI engineering, frontend interfaces, backend services, and design tools.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-black/30 border border-white/[0.06]">
              {skillCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skill-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-white/[0.1] border border-white/10"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {visibleSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.06] hover:bg-white/[0.055] hover:border-white/[0.14] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      border: `1px solid ${skill.color}30`,
                      color: skill.color,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-200 truncate">
                      {skill.name}
                    </p>
                    <p className="text-[10px] font-mono text-slate-500 truncate">
                      {skill.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
