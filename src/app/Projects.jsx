import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const projects = [
  {
    title: "Food Delivery",
    description:
      "A full-stack food delivery app with real-time order tracking, cart management, and seamless UX.",
    image:
      "https://img.freepik.com/free-vector/food-delivery-logo-with-bike-man-courier_1308-48914.jpg",
    tags: ["React", "Node.js", "MongoDB", "HTML", "CSS"],
    liveUrl: "https://food-order-frontend-seven.vercel.app",
    codeUrl: "https://github.com/Manikandan-E56/Food-Order-Frontend.git",
    color: "#f97316",
    featured: true,
  },
  {
    title: "Chat Application",
    description:
      "A real-time chat app with user authentication and group chats powered by Socket.io.",
    image:
      "https://files.ably.io/ghost/prod/2023/01/build-a-realtime-chat-app-from-scratch--1-.png",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    liveUrl: "#",
    codeUrl: "https://github.com/Manikandan-E56/Connectify.git",
    color: "#06b6d4",
  },
  {
    title: "Student Club Management",
    description:
      "Admin and student dashboard for managing university club activities, events, and memberships.",
    image:
      "https://miro.medium.com/v2/resize:fit:1400/1*NaUmBti42n0FMMffyjTtBg.jpeg",
    tags: ["React", "Express", "MongoDB", "HTML", "CSS"],
    liveUrl: "https://student-club-management.vercel.app/",
    codeUrl: "https://github.com/Manikandan-E56/Student-Club-Management.git",
    color: "#22c55e",
  },
  {
    title: "Company-Job Portal",
    description:
      "Admin dashboard for managing job listings and candidate applications built with .NET & SQL Server.",
    image:
      "https://appinventiv.com/wp-content/uploads/2023/04/cost-to-build-a-job-portal-like-Glassdoor.webp",
    tags: ["HTML", "CSS", ".Net", "SQL Server", "C#"],
    liveUrl: "#",
    codeUrl: "https://github.com/Manikandan-E56/JobBoardPlatform_DotNet",
    color: "#a855f7",
  },
  {
    title: "Medorc",
    description:
      "A modern medical data management system designed for streamlined patient and doctor workflows.",
    image:
      "https://www.jotform.com/blog/wp-content/uploads/2019/11/Streamlining-healthcare-data-management-and-collection-8BC2FC-700x424.png",
    tags: ["Figma", "React", "Tailwind CSS"],
    liveUrl: "#",
    codeUrl: "https://github.com/Medorc/medorc-frontend",
    color: "#ec4899",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built with modern UI/UX practices, responsive grids, and smooth animations.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    tags: ["Figma", "React", "Tailwind CSS"],
    liveUrl: "#",
    codeUrl: "https://manikandan-e56.github.io/Manikandan-Portfolio/",
    color: "#6366f1",
  },
  {
    title: "Chat Application UI",
    description:
      "A sleek and modern real-time messaging interface concept crafted in Figma.",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
    tags: ["Figma"],
    liveUrl:
      "https://www.figma.com/design/bHcDkFhBhGg5GkLr2OxUI8/Chat?node-id=0-1&p=f&t=qsYv3oTtl3cPhaqf-0",
    codeUrl: "#",
    color: "#22d3ee",
  },
];

const allTags = [
  "All",
  ...[...new Set(projects.flatMap((p) => p.tags))].sort(),
];

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState("All");

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(selectedTag));

  const showFeaturedLayout = selectedTag === "All" && filteredProjects.length > 0;
  const featuredProject = showFeaturedLayout ? filteredProjects[0] : null;
  const gridProjects = showFeaturedLayout
    ? filteredProjects.slice(1)
    : filteredProjects;

  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
          02 / Selected Work
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Full-stack applications, backend dashboards, and UI concepts built
            with modern web technologies.
          </p>
        </div>
      </motion.div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-10">
        {allTags.map((tag) => {
          const isActive = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                isActive
                  ? "text-white border-indigo-400/40"
                  : "bg-white/[0.025] border-white/[0.07] text-slate-400 hover:text-slate-200 hover:border-white/15"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-indigo-500/20"
                />
              )}
              <span className="relative z-10">{tag}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Horizontal Card (shown in All view) */}
      {featuredProject && (
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="bento-card rounded-3xl overflow-hidden grid lg:grid-cols-12 mb-6 group"
        >
          <div className="lg:col-span-6 relative h-56 sm:h-72 lg:h-auto min-h-[260px] overflow-hidden bg-slate-900">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0c1018] via-[#0c1018]/25 to-transparent" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#07090e]/80 backdrop-blur-md border border-white/15 text-slate-200">
              01 &middot; Featured
            </span>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: featuredProject.color }}
                />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Full Stack Application
                </span>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {featuredProject.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-slate-400 mb-6">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-lg font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {featuredProject.liveUrl !== "#" && (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <span>Live Demo</span>
                  <HiOutlineArrowUpRight size={14} />
                </a>
              )}
              {featuredProject.codeUrl !== "#" && (
                <a
                  href={featuredProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <FaGithub size={14} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </motion.article>
      )}

      {/* Project Grid */}
      <motion.div
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {gridProjects.map((project, idx) => {
            const indexLabel = showFeaturedLayout
              ? String(idx + 2).padStart(2, "0")
              : String(idx + 1).padStart(2, "0");

            return (
              <motion.article
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.title}
                className="bento-card rounded-3xl overflow-hidden flex flex-col group"
              >
                {/* Media */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1018] via-[#0c1018]/20 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#07090e]/80 backdrop-blur-md border border-white/15 text-slate-300">
                      {indexLabel}
                    </span>
                  </div>

                  {/* Subtle top accent hairline */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
                    style={{
                      background: `linear-gradient(90deg, ${project.color}, transparent 75%)`,
                    }}
                  />
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-400 mb-5 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-0.5 rounded-md font-mono bg-white/[0.04] border border-white/[0.07] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="flex gap-2.5 pt-4 border-t border-white/[0.06] mt-auto">
                    {project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-500/90 hover:bg-indigo-500 border border-indigo-400/30 transition-colors"
                      >
                        <FaExternalLinkAlt size={10} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.codeUrl !== "#" && (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                      >
                        <FaGithub size={13} />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
