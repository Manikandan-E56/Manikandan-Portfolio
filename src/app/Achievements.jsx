import { motion } from "framer-motion";
import { FaTrophy, FaMedal, FaCode } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const achievements = [
  {
    icon: FaCode,
    metric: "1414",
    metricSub: "Max Rating",
    title: "LeetCode Contest Rating",
    highlight: "250+ DSA Problems Solved",
    description:
      "Achieved a peak LeetCode contest rating of 1414 by solving over 250+ algorithmic problems, sharpening data structures and problem-solving speed.",
    color: "#f59e0b",
    linkUrl: "https://leetcode.com/u/manikandan-e/",
    linkLabel: "View LeetCode Profile",
    tag: "Competitive Coding",
  },
  {
    icon: FaMedal,
    metric: "2nd",
    metricSub: "of 30+ Teams",
    title: "Smart India Hackathon (SIH)",
    highlight: "Internal Selection Runner-Up",
    description:
      "Secured 2nd place among 30+ cross-departmental teams during the institutional selection rounds for India's largest national hackathon.",
    color: "#818cf8",
    linkUrl: null,
    linkLabel: null,
    tag: "Hackathon",
  },
  {
    icon: FaTrophy,
    metric: "3rd",
    metricSub: "of 10+ Teams",
    title: "Avantaa '24 Project Expo",
    highlight: "Sri Krishna College of Eng. & Tech.",
    description:
      "Led a team to win 3rd place at Avantaa '24 Project Expo for prototyping 'Nexaid', a rapid-response emergency assistance application.",
    color: "#22d3ee",
    linkUrl:
      "https://drive.google.com/file/d/1QgYckKjmPnWaZJjkiiLg6qxR-kAff-ys/view",
    linkLabel: "View Certificate",
    tag: "Project Expo",
  },
];

export default function Achievements() {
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
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">
          04 / Highlights
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Key Achievements
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Recognitions earned through competitive programming, hackathons, and
            collaborative product prototyping.
          </p>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid md:grid-cols-3 gap-5">
        {achievements.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Subtle Top Accent Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
                style={{
                  background: `linear-gradient(90deg, ${item.color}, transparent 75%)`,
                }}
              />

              <div>
                {/* Top Row: Tag & Icon */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: `${item.color}12`,
                      color: item.color,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    {item.tag}
                  </span>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: `${item.color}12`,
                      borderColor: `${item.color}25`,
                      color: item.color,
                    }}
                  >
                    <Icon size={15} />
                  </div>
                </div>

                {/* Big Metric Callout */}
                <div className="flex items-baseline gap-2.5 mb-4">
                  <span
                    className="text-4xl font-extrabold tracking-tight text-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.metric}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {item.metricSub}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p
                  className="text-xs font-medium mb-3"
                  style={{ color: item.color }}
                >
                  {item.highlight}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              {item.linkUrl ? (
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:text-white"
                    style={{ color: item.color }}
                  >
                    <span>{item.linkLabel}</span>
                    <HiOutlineArrowUpRight size={14} />
                  </a>
                </div>
              ) : (
                <div className="mt-6 pt-4 border-t border-white/[0.06]">
                  <span className="text-xs font-mono text-slate-500">
                    Institutional Recognition
                  </span>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
