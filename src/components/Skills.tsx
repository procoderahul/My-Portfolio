import {useState} from 'react';
import {motion} from 'motion/react';
import {
  BarChart3,
  Code2,
  Compass,
  Database,
  GitBranch,
  Layers,
} from 'lucide-react';
import {portfolioData, type SkillCategory} from '../data/portfolioData';

const iconMap: Record<SkillCategory['iconKey'], typeof Code2> = {
  code: Code2,
  barChart: BarChart3,
  layers: Layers,
  database: Database,
  compass: Compass,
  workflow: GitBranch,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter(
          (cat) => cat.id === selectedCategory,
        );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-300">
              Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Technical Skills
            </h2>
            <p className="mt-3 text-[15px] text-slate-400">
              Core technologies and analytical practices across database
              engineering, ETL pipelines, and business intelligence.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skill categories"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800/90 bg-[#0B1120] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[36px] rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
              }`}
            >
              All ({portfolioData.skillCategories.length})
            </button>
            {portfolioData.skillCategories.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {category.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            selectedCategory === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleCategories.map((category, index) => {
            const Icon = iconMap[category.iconKey];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 transition-colors duration-150 hover:border-slate-700/90"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#060913] text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {category.skills.length} skills
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {category.description}
                </p>

                <ul className="mt-5 divide-y divide-slate-800/70 border-t border-slate-800/70">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 text-sm text-slate-200"
                    >
                      <span>{skill}</span>
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-blue-400/80"
                      />
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
