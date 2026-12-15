import {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';
import {downloadResumePdf} from '../utils/downloadResume';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const {personal, hero} = portfolioData;

  const handleDownload = async () => {
    setDownloading(true);
    await downloadResumePdf();
    window.setTimeout(() => setDownloading(false), 600);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/70"
    >
      {/* Subtle architectural grid & restrained analytics vector background */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <defs>
          <linearGradient id="heroFlowBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroFlowIndigo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-60 540 C 260 490, 480 610, 820 420 C 1060 285, 1240 310, 1500 220"
          stroke="url(#heroFlowBlue)"
          strokeWidth="1.25"
          initial={{pathLength: 0.25, opacity: 0.35}}
          animate={{pathLength: 1, opacity: 0.7}}
          transition={{duration: 1.6, ease: [0.16, 1, 0.3, 1]}}
        />
        <motion.path
          d="M-40 620 C 310 560, 560 470, 910 520 C 1150 555, 1300 430, 1500 380"
          stroke="url(#heroFlowIndigo)"
          strokeWidth="1"
          initial={{pathLength: 0.2, opacity: 0.25}}
          animate={{pathLength: 1, opacity: 0.55}}
          transition={{duration: 1.9, ease: [0.16, 1, 0.3, 1], delay: 0.15}}
        />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400"
            >
              <span className="font-mono text-cyan-300">{personal.status}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{personal.roleTitle}</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {hero.heading}
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
              className="mt-4 max-w-2xl font-display text-xl font-semibold leading-snug text-slate-200 sm:text-2xl"
            >
              {hero.headline}
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
            >
              {hero.supportingDescription}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#0B1120] px-5 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/60 hover:bg-[#111A2E] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer disabled:opacity-75"
              >
                <Download className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{downloading ? 'Preparing PDF...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links & Location Line */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/70 pt-6 text-sm text-slate-400"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rahul Dubey GitHub profile"
                className="inline-flex min-h-[40px] items-center gap-2 text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
              >
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rahul Dubey LinkedIn profile"
                className="inline-flex min-h-[40px] items-center gap-2 text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
              >
                <Linkedin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 sm:ml-auto">
                <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>
                  {personal.currentCompany} · {personal.location}
                </span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Editorial Portrait & Data Architecture Frame */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex min-h-[380px] flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1120] lg:h-full">
              {!imageError ? (
                <img
                  src={personal.profileImage}
                  alt="Rahul Dubey, Data Analyst and PL/SQL Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full flex-1 object-cover object-top"
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-[#0B1120] via-[#101B33] to-[#080E1C] p-8 text-center">
                  <div className="font-display text-4xl font-bold text-slate-200">
                    RD
                  </div>
                  <p className="mt-2 text-sm text-slate-400">
                    {personal.name} · {personal.currentPosition}
                  </p>
                </div>
              )}

              {/* Measured scrim for crisp WCAG AA legibility on portrait footer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060913]/95 via-[#060913]/65 to-transparent"
              />

              {/* Subtle data-analytics sparkline & role context footer */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-slate-700/60 bg-[#080E1C]/85 p-4 backdrop-blur-md">
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-cyan-300">
                      {personal.currentPosition}
                    </p>
                    <p className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                      {personal.currentCompany}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-slate-400 tabular-nums">
                      {personal.employmentPeriod} · {personal.location}
                    </p>
                  </div>

                  {/* Minimalist analytical bar motif */}
                  <svg
                    aria-hidden="true"
                    width="74"
                    height="36"
                    viewBox="0 0 74 36"
                    fill="none"
                    className="shrink-0"
                  >
                    <rect x="2" y="20" width="7" height="14" rx="1.5" fill="#1E3A8A" />
                    <rect x="14" y="14" width="7" height="20" rx="1.5" fill="#2563EB" />
                    <rect x="26" y="18" width="7" height="16" rx="1.5" fill="#1D4ED8" />
                    <rect x="38" y="9" width="7" height="25" rx="1.5" fill="#3B82F6" />
                    <rect x="50" y="12" width="7" height="22" rx="1.5" fill="#06B6D4" />
                    <rect x="62" y="4" width="7" height="30" rx="1.5" fill="#22D3EE" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
