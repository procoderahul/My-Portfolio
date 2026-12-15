import {motion} from 'motion/react';
import {Building2, Calendar, MapPin} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-cyan-300">Career Timeline</p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Professional Experience
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Vertical hairline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-slate-800 md:left-[220px]"
          />

          <div className="space-y-10">
            {portfolioData.experience.map((item) => (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="relative grid grid-cols-1 gap-6 pl-10 md:grid-cols-[200px_1fr] md:gap-12 md:pl-0"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-[7px] top-2 h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-[#060913] md:left-[215.5px]"
                />

                {/* Left Timeline Meta */}
                <div className="flex flex-col gap-1.5 md:pr-6 md:text-right">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 tabular-nums md:justify-end">
                    <Calendar className="h-3.5 w-3.5 shrink-0 md:hidden" aria-hidden="true" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-400 md:justify-end">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Right Role Card */}
                <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8">
                  <div className="flex flex-col gap-1 border-b border-slate-800/80 pb-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
                      <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.company}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                      {item.role}
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-[15px] leading-relaxed text-slate-300">
                    {item.responsibilities.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Stack (clean unboxed metadata) */}
                  <div className="mt-7 border-t border-slate-800/80 pt-5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs">
                      <span className="font-medium text-slate-400">
                        Technologies:
                      </span>
                      {item.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span className="font-mono text-slate-200">{tech}</span>
                          {idx < item.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
