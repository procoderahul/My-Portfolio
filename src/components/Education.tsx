import {motion} from 'motion/react';
import {GraduationCap} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';

export function Education() {
  const {education} = portfolioData;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-cyan-300">
              Academic Foundation
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Education
            </h2>
          </div>

          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-8"
          >
            <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#060913] text-cyan-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-cyan-300 tabular-nums">
                      {education.duration}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                      {education.institution}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium text-slate-200">
                      {education.degree}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-400">
                      {education.specialization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row items-baseline justify-between border-t border-slate-800/80 pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <span className="text-xs font-medium text-slate-400">
                    CGPA
                  </span>
                  <span className="font-mono text-2xl font-semibold text-white tabular-nums sm:mt-1">
                    {education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
