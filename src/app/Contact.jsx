import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { RiSendPlaneFill } from "react-icons/ri";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineCheck,
  HiOutlineDuplicate,
} from "react-icons/hi";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";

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
];

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const emailAddress = "emanigandan58@gmail.com";

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_js471rj",
        "template_154p6fr",
        form.current,
        "Y_-QvcP4nNEEORa6x"
      )
      .then(
        () => {
          setStatus("success");
          e.target.reset();
        },
        () => {
          setStatus("error");
        }
      )
      .finally(() => {
        setLoading(false);
        setTimeout(() => setStatus(null), 4500);
      });
  };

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
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
          05 / Contact
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&apos;s build something great.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Open to full-time engineering roles, freelance web projects, and
            technical collaborations.
          </p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column — Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col gap-5"
        >
          {/* Availability Card */}
          <div className="bento-card rounded-3xl p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-sm font-semibold text-emerald-300">
                Available for work
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Currently open to full-time Software / Full Stack Engineer roles
              and select freelance engagements.
            </p>
          </div>

          {/* Direct Channels Card */}
          <div className="bento-card rounded-3xl p-6 flex flex-col gap-5">
            <h3 className="text-base font-bold text-white">Direct Channels</h3>

            {/* Email with Copy Action */}
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-3 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-300 flex-shrink-0">
                  <HiOutlineMail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                    {emailAddress}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:bg-white/10 hover:text-white transition-colors inline-flex items-center gap-1 flex-shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <HiOutlineCheck size={13} className="text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <HiOutlineDuplicate size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-300 flex-shrink-0">
                <HiOutlineLocationMarker size={18} />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-200">
                  Coimbatore, Tamil Nadu
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-white/[0.06]">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-3">
                Profiles
              </p>
              <div className="flex gap-2.5">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all inline-flex items-center justify-center gap-2 text-xs font-medium"
                  >
                    <Icon size={15} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-7 bento-card rounded-3xl p-7 sm:p-8"
        >
          <h3 className="text-lg font-bold text-white mb-1">Send a Message</h3>
          <p className="text-xs sm:text-sm text-slate-400 mb-6">
            Fill out the form below and I&apos;ll get back to you promptly.
          </p>

          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="user_name"
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#07090e]/80 border border-white/[0.08] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#07090e]/80 border border-white/[0.08] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project, role, or inquiry..."
                rows="5"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#07090e]/80 border border-white/[0.08] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <span>Send Message</span>
                  <RiSendPlaneFill size={16} />
                </>
              )}
            </button>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-xs sm:text-sm py-2.5 px-4 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
              >
                Message sent successfully. Thank you for reaching out!
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-xs sm:text-sm py-2.5 px-4 rounded-xl bg-rose-500/10 text-rose-300 border border-rose-500/25"
              >
                Failed to send message. Please try again or email directly.
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
