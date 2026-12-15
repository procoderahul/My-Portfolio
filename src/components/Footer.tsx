import {Github, Linkedin} from 'lucide-react';
import {portfolioData} from '../data/portfolioData';

export function Footer() {
  const {personal, navigation} = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#04070F]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-cyan-300"
            >
              {personal.name}
            </a>
            <p className="mt-1 text-sm text-slate-400">
              {personal.footerSubtitle}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="py-1 whitespace-nowrap transition-colors hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {currentYear} {personal.name}. All rights reserved.
          </p>
          <p>{personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
