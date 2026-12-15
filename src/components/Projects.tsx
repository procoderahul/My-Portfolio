import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import {portfolioData, type ProjectItem} from '../data/portfolioData';
import {RetailEtlVisual, SportsAnalyticsVisual} from './ProjectMockups';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-300">Selected Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-[15px] text-slate-400">
              End-to-end analytics solutions and ETL pipelines built for data
              quality, query efficiency, and decision-ready KPI reporting.
            </p>
          </div>

          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Project Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1120] transition-colors duration-200 hover:border-slate-700"
            >
              {/* Interactive Visual / Dashboard Mockup Frame */}
              <div className="min-h-[285px] border-b border-slate-800/90">
                {project.visualType === 'sports-analytics' ? (
                  <SportsAnalyticsVisual />
                ) : (
                  <RetailEtlVisual />
                )}
              </div>

              {/* Project Narrative Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                {/* Quiet unboxed metadata line */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                  <span className="font-mono text-cyan-300 tabular-nums">
                    {project.year}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold text-slate-400">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {project.keyFeatures.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action Row */}
                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-800/80 pt-5 text-xs">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2"
                      >
                        <span className="font-mono text-slate-200">{tech}</span>
                        {idx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#060913] px-4 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Details</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-800 px-4 text-xs font-semibold text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span>{project.liveLabel ?? 'Live Demo'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03060E]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/90 bg-[#0B1120] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-5">
              <div>
                <p className="font-mono text-xs text-cyan-300 tabular-nums">
                  {selectedProject.year} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#060913] text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-slate-800">
              {selectedProject.visualType === 'sports-analytics' ? (
                <SportsAnalyticsVisual />
              ) : (
                <RetailEtlVisual />
              )}
            </div>

            <div className="space-y-6 p-6">
              <div>
                <h4 className="text-xs font-semibold text-slate-400">
                  Overview
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400">
                  Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {selectedProject.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-300">
                  <span className="text-slate-500">Stack:</span>
                  {selectedProject.technologies.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      <span className="font-mono">{tech}</span>
                      {idx < selectedProject.technologies.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>{selectedProject.liveLabel ?? 'Live Demo'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-800 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
