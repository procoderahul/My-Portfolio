import {motion} from 'motion/react';
import {portfolioData} from '../data/portfolioData';

export function About() {
  const {about} = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium text-cyan-300">
              Profile &amp; Engineering Focus
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* 4 Professional Highlights Grid */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 lg:pt-8"
          >
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800/90 bg-slate-800/70 sm:grid-cols-2">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between bg-[#0B1120] p-6 transition-colors duration-150 hover:bg-[#0F172A]"
                >
                  <span className="text-xs font-medium text-slate-400">
                    {item.label}
                  </span>
                  <div className="mt-4">
                    <p className="font-display text-lg font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
