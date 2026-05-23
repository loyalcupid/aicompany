import { AlertTriangle, ArrowRight, Crown, Layers3, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import {
  getDashboardRisks,
  getDashboardStats,
  getDepartmentSummary,
  getKpiDecisionList,
  getMonthlyCommandMetrics,
  getProjects,
} from '../data/mockData';
import { ProgressBar } from '../components/ProgressBar';
import { ProjectCard } from '../components/ProjectCard';
import { RiskBadge } from '../components/RiskBadge';
import { StatCard } from '../components/StatCard';

export function DashboardPage() {
  const { locale } = useLocale();
  const dashboardRisks = getDashboardRisks(locale);
  const dashboardStats = getDashboardStats(locale);
  const departmentSummary = getDepartmentSummary(locale);
  const kpiDecisionList = getKpiDecisionList(locale);
  const monthlyCommandMetrics = getMonthlyCommandMetrics(locale);
  const projects = getProjects(locale);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-800 to-navy-700 p-8 text-white shadow-soft">
        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-gold-200 ring-1 ring-white/10">
              <Crown className="mr-2 h-4 w-4" />
              {locale === 'ko' ? 'CEO 컨트롤 개요' : 'CEO Control Overview'}
            </div>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              {locale === 'ko'
                ? '전략 실행, 성장, 리스크 관리를 위한 프리미엄 AI 운영 비즈니스 대시보드.'
                : 'Premium AI-operated business dashboard for strategic execution, growth, and risk control.'}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
              {locale === 'ko'
                ? 'Yang Ho Kim은 운영, 마케팅, 재무, 소싱, 법무, 기술 전반의 AI 임원진을 하나의 투자자 친화적 컨트롤 레이어에서 관리합니다.'
                : 'Yang Ho Kim oversees AI executives across operations, marketing, finance, sourcing, legal, and technology with a single investor-presentable control layer.'}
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
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {locale === 'ko' ? '오늘의 핵심 결정' : "Today's Key Decisions"}
                </p>
                <h2 className="mt-2 text-xl font-bold text-navy-900">
                  {locale === 'ko' ? 'CEO 승인 대기열' : 'CEO approval queue'}
                </h2>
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {locale === 'ko' ? 'AI 부서 상태' : 'AI Department Status'}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy-900">
                {locale === 'ko' ? '운영 요약' : 'Operations summary'}
              </h2>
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {locale === 'ko' ? '리스크 알림' : 'Risk Alerts'}
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy-900">
                {locale === 'ko' ? '거버넌스 및 컴플라이언스 워치리스트' : 'Governance and compliance watchlist'}
              </h2>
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
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            {locale === 'ko' ? '프로젝트 진행 현황' : 'Project Progress'}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy-900">
            {locale === 'ko' ? '실시간 실행 파이프라인' : 'Live execution pipeline'}
          </h2>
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
