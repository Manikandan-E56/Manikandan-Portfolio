import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiCheckBadge,
  HiOutlineEye,
  HiOutlineArrowTopRightOnSquare,
  HiXMark,
} from "react-icons/hi2";
import * as pdfjsLib from "pdfjs-dist";
import PdfjsWorker from "pdfjs-dist/build/pdf.worker?url";

// Point pdfjs to the local bundled worker (works correctly with Vite + pdfjs v5)
pdfjsLib.GlobalWorkerOptions.workerSrc = PdfjsWorker;

// eslint-disable-next-line react/prop-types
function PdfThumbnail({ url, color }) {
  const canvasRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);

    const render = async () => {
      try {
        const pdf = await pdfjsLib.getDocument(url).promise;
        const page = await pdf.getPage(1);

        const desiredWidth = 420;
        const nativeViewport = page.getViewport({ scale: 1 });
        const scale = desiredWidth / nativeViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const ctx = canvas.getContext("2d");
        await page.render({ canvasContext: ctx, viewport }).promise;

        if (!cancelled) setLoading(false);
      } catch {
        if (!cancelled) setError(true);
      }
    };

    render();
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (error) return null;

  return (
    <>
      {loading && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${color}18, rgba(12, 16, 24, 0.95))`,
          }}
        >
          <div
            className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: `${color}70`, borderTopColor: "transparent" }}
          />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
        style={{ display: loading ? "none" : "block" }}
      />
    </>
  );
}

const base = import.meta.env.BASE_URL;

const certificates = [
  {
    image: `${base}img/java Basic.jpg`,
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "Aug 2024",
    color: "#ef4444",
  },
  {
    image: `${base}img/Udemy.jpg`,
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    date: "Dec 2024",
    color: "#a855f7",
  },
  {
    image: `${base}img/Backend.png`,
    title: "Backend Development",
    issuer: "Coursera",
    date: "Mar 2025",
    color: "#06b6d4",
  },
  {
    image: `${base}img/Frontend Developer.png`,
    title: "Frontend Development (React)",
    issuer: "HackerRank",
    date: "Mar 2025",
    color: "#f97316",
  },
  {
    image: `${base}img/css Basic.png`,
    title: "CSS (Basic)",
    issuer: "HackerRank",
    date: "Mar 2025",
    color: "#3b82f6",
  },
  {
    image: `${base}img/JavaScript.png`,
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    date: "Mar 2025",
    color: "#eab308",
  },
  {
    pdf: `${base}img/Wipro.pdf`,
    title: "Wipro TalentNext",
    issuer: "Wipro",
    date: "Jul 2025",
    color: "#22d3ee",
    verifyUrl: `${base}img/Wipro.pdf`,
  },
];

const issuerColors = {
  HackerRank: "#10b981",
  Udemy: "#a855f7",
  Coursera: "#3b82f6",
  Wipro: "#22d3ee",
};

export default function Certification() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
          03 / Credentials
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Verified Certifications
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Industry-recognized certifications validating core frontend,
            backend, and algorithmic engineering skills.
          </p>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert, index) => {
          const issuerColor = issuerColors[cert.issuer] || cert.color;
          return (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="bento-card rounded-3xl overflow-hidden flex flex-col group"
            >
              {/* Preview */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                {cert.image && (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

                {cert.pdf && (
                  <div className="w-full h-full relative overflow-hidden">
                    <PdfThumbnail url={cert.pdf} color={cert.color} />
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1018] via-[#0c1018]/15 to-transparent" />

                {/* Top Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
                  style={{
                    background: `linear-gradient(90deg, ${cert.color}, transparent 75%)`,
                  }}
                />

                {/* Quick Preview Button */}
                {cert.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Preview ${cert.title}`}
                    className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium bg-[#07090e]/80 backdrop-blur-md border border-white/15 text-slate-200 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
                  >
                    <HiOutlineEye size={13} />
                    <span>Preview</span>
                  </button>
                ) : (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cert.title} PDF`}
                    className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium bg-[#07090e]/80 backdrop-blur-md border border-white/15 text-slate-200 hover:bg-white/15 hover:text-white transition-colors"
                  >
                    <HiOutlineArrowTopRightOnSquare size={13} />
                    <span>PDF</span>
                  </a>
                )}
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-base font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: `${issuerColor}12`,
                      color: issuerColor,
                      borderColor: `${issuerColor}30`,
                    }}
                  >
                    <HiCheckBadge size={14} />
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {cert.date}
                  </span>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-semibold bg-white/[0.04] border border-white/[0.08] text-slate-200 hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                  >
                    <span>Open Credential</span>
                    <HiOutlineArrowTopRightOnSquare size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Lightbox Modal for Certificate Images */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-[#0c1018] border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedCert.issuer} &middot; {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => setSelectedCert(null)}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <HiXMark size={18} />
                </button>
              </div>
              <div className="bg-black/40 p-3 sm:p-5 flex items-center justify-center max-h-[75vh]">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[68vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
