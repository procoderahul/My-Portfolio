import {motion} from 'motion/react';
import {Award} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-cyan-300">
            Credentials &amp; Training
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Certifications
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioData.certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 transition-colors duration-150 hover:border-slate-700/90 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#060913] text-blue-400">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {cert.year}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {cert.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  {cert.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
