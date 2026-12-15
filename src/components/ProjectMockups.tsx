import {useState} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  TrendingUp,
} from 'lucide-react';

export function SportsAnalyticsVisual() {
  const [view, setView] = useState<'dashboard' | 'architecture'>('dashboard');
  const [focusMetric, setFocusMetric] = useState<'career' | 'match'>('career');

  const careerPoints = '24,104 72,88 120,94 168,66 216,58 264,42 312,30';
  const matchPoints = '24,96 72,72 120,82 168,54 216,70 264,38 312,48';
  const barHeights =
    focusMetric === 'career'
      ? [34, 48, 44, 62, 70, 84, 92]
      : [42, 66, 56, 78, 64, 88, 76];

  return (
    <div className="flex h-full flex-col justify-between bg-[#070C18] p-5">
      {/* Top interactive switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
        <span className="font-mono text-[11px] text-slate-400">
          Analytics Preview · Power BI &amp; Tableau
        </span>
        <div className="flex items-center gap-1 rounded-md border border-slate-800 bg-[#0B1120] p-0.5">
          <button
            type="button"
            onClick={() => setView('dashboard')}
            className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              view === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Dashboard View
          </button>
          <button
            type="button"
            onClick={() => setView('architecture')}
            className={`rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
              view === 'architecture'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Data Model
          </button>
        </div>
      </div>

      {view === 'dashboard' ? (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
          {/* Interactive lens buttons */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <TrendingUp className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>
                {focusMetric === 'career'
                  ? 'Career Performance Trajectory'
                  : 'Match Contribution Breakdown'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFocusMetric('career')}
                className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  focusMetric === 'career'
                    ? 'bg-cyan-500/15 text-cyan-300'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Career
              </button>
              <button
                type="button"
                onClick={() => setFocusMetric('match')}
                className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  focusMetric === 'match'
                    ? 'bg-cyan-500/15 text-cyan-300'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                Match Impact
              </button>
            </div>
          </div>

          {/* Vector Chart Area */}
          <div className="rounded-lg border border-slate-800/80 bg-[#0B1120] p-3.5">
            <svg
              viewBox="0 0 340 128"
              className="h-32 w-full"
              role="img"
              aria-label="Conceptual sports performance trend visualization"
            >
              {/* Subtle horizontal guides */}
              <line x1="16" y1="28" x2="324" y2="28" stroke="#1E293B" strokeDasharray="3 3" />
              <line x1="16" y1="68" x2="324" y2="68" stroke="#1E293B" strokeDasharray="3 3" />
              <line x1="16" y1="108" x2="324" y2="108" stroke="#1E293B" />

              {/* Background bars */}
              {barHeights.map((height, idx) => {
                const x = 18 + idx * 48;
                const scaled = Math.round(height * 0.78);
                return (
                  <rect
                    key={idx}
                    x={x}
                    y={108 - scaled}
                    width="14"
                    height={scaled}
                    rx="2"
                    fill={idx >= 5 ? '#1D4ED8' : '#172554'}
                    opacity="0.75"
                  />
                );
              })}

              {/* Trend line */}
              <polyline
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={focusMetric === 'career' ? careerPoints : matchPoints}
              />

              {/* Nodes */}
              {(focusMetric === 'career' ? careerPoints : matchPoints)
                .split(' ')
                .map((coord, idx) => {
                  const [cx, cy] = coord.split(',');
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="3.2"
                      fill="#060913"
                      stroke="#22D3EE"
                      strokeWidth="2"
                    />
                  );
                })}
            </svg>
          </div>

          {/* Bottom analytical layers summary */}
          <div className="grid grid-cols-3 gap-2.5 text-left">
            <div className="rounded-lg border border-slate-800/70 bg-[#0B1120] px-3 py-2">
              <p className="font-mono text-[10px] text-slate-400">Layer 1</p>
              <p className="mt-0.5 text-xs font-medium text-slate-200">
                Python Stats
              </p>
            </div>
            <div className="rounded-lg border border-slate-800/70 bg-[#0B1120] px-3 py-2">
              <p className="font-mono text-[10px] text-slate-400">Layer 2</p>
              <p className="mt-0.5 text-xs font-medium text-slate-200">
                SQL Schema
              </p>
            </div>
            <div className="rounded-lg border border-slate-800/70 bg-[#0B1120] px-3 py-2">
              <p className="font-mono text-[10px] text-slate-400">Layer 3</p>
              <p className="mt-0.5 text-xs font-medium text-cyan-300">
                DAX &amp; Power BI
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#0B1120] p-3">
              <p className="font-mono text-[11px] text-cyan-300">
                dim_player · SQL
              </p>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-400">
                player_id (PK)
                <br />
                career_span · role
                <br />
                match_history_key
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#0B1120] p-3">
              <p className="font-mono text-[11px] text-blue-300">
                fact_match_stats · SQL
              </p>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-400">
                match_id (PK)
                <br />
                contribution_index
                <br />
                trend_rolling_avg
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800/80 bg-[#0B1120] p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
              <Layers className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              <span>Power Query &amp; DAX KPI Layer</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Automated cleaning in Python feeds structured SQL tables, powering
              DAX measures for interactive Power BI &amp; Tableau career
              dashboards.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface EtlStage {
  id: string;
  label: string;
  short: string;
  detail: string;
  highlight?: string;
}

const etlStages: EtlStage[] = [
  {
    id: 'extract',
    label: 'Extract & Stage',
    short: '01. Ingest',
    detail:
      'Collects multi-source supply chain feeds into structured SQL staging tables for repeatable batch processing.',
  },
  {
    id: 'validate',
    label: 'Data Validation',
    short: '02. Validate',
    detail:
      'Enforces schema checks, key integrity, and anomaly filtering before records move into analytical layers.',
  },
  {
    id: 'transform',
    label: 'SQL Optimization',
    short: '03. Transform',
    detail:
      'Refactored joins, indexing, and set-based SQL transformations to streamline supply chain aggregations.',
    highlight: '30% faster processing time',
  },
  {
    id: 'recovery',
    label: 'Logging & Recovery',
    short: '04. Recover',
    detail:
      'Dedicated error-logging tables and recovery checkpoints ensure reliable pipeline execution and reporting continuity.',
  },
];

export function RetailEtlVisual() {
  const [activeStageId, setActiveStageId] = useState<string>('transform');
  const activeStage =
    etlStages.find((stage) => stage.id === activeStageId) ?? etlStages[2];

  return (
    <div className="flex h-full flex-col justify-between bg-[#070C18] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
        <span className="font-mono text-[11px] text-slate-400">
          Interactive Pipeline Architecture · Supply Chain ETL
        </span>
        <span className="font-mono text-[11px] font-medium text-cyan-300 tabular-nums">
          −30% Processing Time
        </span>
      </div>

      {/* Clickable Pipeline Stages */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {etlStages.map((stage, index) => {
          const isActive = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageId(stage.id)}
              className={`group relative flex flex-col items-start rounded-lg border p-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                isActive
                  ? 'border-cyan-400/70 bg-[#101C33] text-white'
                  : 'border-slate-800 bg-[#0B1120] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <span className="font-mono text-[10px] text-cyan-300/90 tabular-nums">
                {stage.short}
              </span>
              <span className="mt-1 text-xs font-semibold leading-snug">
                {stage.label}
              </span>
              {index < etlStages.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-3 w-3 text-slate-600 sm:block sm:absolute sm:-right-2.5 sm:top-1/2 sm:-translate-y-1/2 sm:z-10"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Inspector */}
      <div className="mt-4 rounded-lg border border-slate-800/80 bg-[#0B1120] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            {activeStage.id === 'recovery' ? (
              <AlertTriangle className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
            ) : activeStage.id === 'validate' ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            ) : (
              <Database className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            )}
            <span>{activeStage.label}</span>
          </div>
          {activeStage.highlight && (
            <span className="font-mono text-[11px] text-cyan-300 tabular-nums">
              {activeStage.highlight}
            </span>
          )}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          {activeStage.detail}
        </p>
      </div>

      {/* Footer note on interactive inspection */}
      <p className="mt-3 font-mono text-[11px] text-slate-500">
        Select any stage above to inspect the ETL workflow design.
      </p>
    </div>
  );
}
