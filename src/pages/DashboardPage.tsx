import { AlertTriangle, ArrowRight, Crown, Layers3, Sparkles } from 'lucide-react';
import {
  dashboardRisks,
  dashboardStats,
  departmentSummary,
  kpiDecisionList,
  monthlyCommandMetrics,
  projects,
} from '../data/mockData';
import { ProgressBar } from '../components/ProgressBar';
import { ProjectCard } from '../components/ProjectCard';
import { RiskBadge } from '../components/RiskBadge';
import { StatCard } from '../components/StatCard';

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-800 to-navy-700 p-8 text-white shadow-soft">
        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-gold-200 ring-1 ring-white/10">
              <Crown className="mr-2 h-4 w-4" />
              CEO Control Overview
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Premium AI-operated business dashboard for strategic execution, growth, and risk control.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
              Yang Ho Kim oversees AI executives across operations, marketing, finance, sourcing, legal, and
              technology with a single investor-presentable control layer.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {monthlyCommandMetrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{metric.label}</p>
                  <p className="mt-1 text-lg font-bold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[1.75rem] border border-white/10 p-6 text-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Today’s Key Decisions</p>
                <h2 className="mt-2 text-xl font-bold text-navy-900">CEO approval queue</h2>
              </div>
              <Sparkles className="h-5 w-5 text-gold-500" />
            </div>
            <div className="mt-5 space-y-3">
              {kpiDecisionList.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  <p className="text-sm font-medium text-slate-700">{item}</p>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">AI Department Status</p>
              <h2 className="mt-2 text-xl font-bold text-navy-900">Operations summary</h2>
            </div>
            <Layers3 className="h-5 w-5 text-navy-500" />
          </div>
          <div className="mt-6 space-y-5">
            {departmentSummary.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{item.label}</span>
                  <span className="text-slate-500">{item.status}</span>
                </div>
                <ProgressBar value={Number.parseInt(item.value, 10)} />
                <p className="mt-2 text-right text-xs font-semibold text-slate-500">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Risk Alerts</p>
              <h2 className="mt-2 text-xl font-bold text-navy-900">Governance and compliance watchlist</h2>
            </div>
            <AlertTriangle className="h-5 w-5 text-rose-500" />
          </div>
          <div className="mt-6 space-y-4">
            {dashboardRisks.map((risk) => (
              <div key={risk.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-navy-900">{risk.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{risk.description}</p>
                  </div>
                  <RiskBadge level={risk.level} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Project Progress</p>
          <h2 className="mt-2 text-2xl font-bold text-navy-900">Live execution pipeline</h2>
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
