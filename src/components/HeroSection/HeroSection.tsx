import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye, Github, Linkedin, X } from "lucide-react";
import { SiCodingninjas } from "react-icons/si";
import CubeShowcase from "@/components/CubePortfolio/Cube";
import {
  LEETCODE_URL,
  LINKEDIN_URL,
  GITHUB_URL,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_URL,
  profile,
  Coding_Nunjas_URL
} from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

function StaggeredLine({
  text,
  className,
  delay = 0,
  step = 0.035,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: "0.45em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: delay + index * step, ease: EASE }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M8.2 16.8 4.4 13l3.8-3.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.8 5.2 9.7 9.3a2.2 2.2 0 0 0 0 3.1l4.1 4.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 18.6h7.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const pills = [
  { label: "GitHub", href: GITHUB_URL, icon: Github },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: Linkedin },
  { label: "LeetCode", href: LEETCODE_URL, icon: LeetCodeIcon },
  { label: "Coding Ninjas", href: Coding_Nunjas_URL, icon: SiCodingninjas }
];

export default function HeroSection() {
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (!preview) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <section className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:pb-24 lg:pt-20">
      <div className="flex w-full justify-center lg:w-auto lg:shrink-0">
        <CubeShowcase />
      </div>

      <div className="w-full min-w-0 max-w-xl lg:flex-1">
        <motion.p
          className="mb-4 text-[11px] uppercase tracking-[0.42em] text-white/40"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Portfolio
        </motion.p>

        <h1 className="text-[clamp(2.6rem,8vw,4.6rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-white">
          <StaggeredLine text={profile.name} />
        </h1>

        <p
          className="mt-5 text-[clamp(0.72rem,2.5vw,0.95rem)] tracking-[0.04em] text-white/55"
          style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}
        >
          <StaggeredLine text={profile.subtitle} delay={0.45} step={0.018} />
        </p>

        <motion.p
          className="mt-6 max-w-md text-sm leading-relaxed text-white/60 sm:text-[15px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
        >
          {profile.bio}
        </motion.p>

        <motion.div
          className="mt-8 h-px w-full max-w-md bg-white/15"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
        />

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: EASE }}
        >
          <motion.a
            href={RESUME_PDF_URL}
            download={RESUME_DOWNLOAD_NAME}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(255,255,255,0.12)]"
          >
            <Download className="h-4 w-4" />
            Resume PDF
          </motion.a>
          <button
            type="button"
            onClick={() => setPreview(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm text-white/80 transition hover:-translate-y-0.5 hover:border-white/35 hover:text-white"
          >
            <Eye className="h-4 w-4" />
            Preview
          </button>
        </motion.div>

        <motion.div
          className="mt-5 flex flex-wrap gap-2.5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.38, ease: EASE }}
        >
          {pills.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white/75 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </motion.a>
            );
          })}
        </motion.div>
      </div>

      {preview ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-3 sm:items-center sm:p-6"
          role="presentation"
          onClick={() => setPreview(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
            className="flex h-[min(82vh,760px)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="text-sm text-white/80">Ujwal Ramteke — Resume</p>
              <button
                type="button"
                onClick={() => setPreview(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-white/70 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>
            <iframe
              title="Resume preview"
              src={RESUME_PDF_URL}
              className="h-full w-full flex-1 bg-white"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
