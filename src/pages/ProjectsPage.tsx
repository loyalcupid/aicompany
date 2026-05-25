import { AlertTriangle, ArrowRightCircle, BriefcaseBusiness, Crown, Target } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { ProgressBar } from '../components/ProgressBar';
import { RiskBadge } from '../components/RiskBadge';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { useLocale } from '../context/LocaleContext';
import { useProject } from '../context/ProjectContext';
import { getProjectWorkspace, getProjects } from '../data/mockData';

export function ProjectsPage() {
  const { locale } = useLocale();
  const { selectedProjectId, setSelectedProjectId } = useProject();
  const projects = getProjects(locale);
  const selectedProject = getProjectWorkspace(locale, selectedProjectId);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '실행 보드' : 'Execution Board'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '프로젝트 목록 + 프로젝트 상세 운영' : 'Projects'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '프로젝트 목록에서 현재 운영 중인 핵심 과제를 선택하고, 바로 상세 실행 워크스페이스로 진입할 수 있습니다.'
            : 'Select an active initiative from the list below and move directly into its detailed execution workspace.'}
        </p>
      </div>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-navy-900">{locale === 'ko' ? '프로젝트 목록' : 'Project List'}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {locale === 'ko' ? '클릭하면 하단에 상세 운영 패널이 열립니다.' : 'Click a card to open its operating workspace below.'}
            </p>
          </div>
          <div className="rounded-2xl border border-gold-200 bg-gold-50 px-4 py-2 text-sm font-semibold text-gold-700">
            {locale === 'ko' ? '핵심 운영 프로젝트: Coffee Atlas' : 'Primary operating project: Coffee Atlas'}
          </div>
        </div>
        <div className="grid gap-5 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              selected={project.id === selectedProjectId}
              onSelect={() => setSelectedProjectId(project.id)}
            />
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center rounded-full bg-navy-50 px-4 py-2 text-sm font-semibold text-navy-700">
              <Crown className="mr-2 h-4 w-4 text-gold-500" />
              {selectedProject.subtitle}
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-950">{selectedProject.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{selectedProject.objective}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {locale === 'ko' ? '현재 단계' : 'Current Stage'}
                </p>
                <p className="mt-2 text-lg font-bold text-navy-900">{selectedProject.stage}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {locale === 'ko' ? '총괄 오너' : 'Owner'}
                </p>
                <p className="mt-2 text-lg font-bold text-navy-900">{selectedProject.owner}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {locale === 'ko' ? '타깃 사용자' : 'Target Users'}
                </p>
                <p className="mt-2 text-sm font-medium leading-6 text-navy-900">{selectedProject.targetUsers}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-600">
                <span>{locale === 'ko' ? '프로젝트 진행률' : 'Project Progress'}</span>
                <span>{selectedProject.progress}%</span>
              </div>
              <ProgressBar value={selectedProject.progress} />
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-navy-900">
              <Target className="h-5 w-5 text-gold-500" />
              <h3 className="text-lg font-bold">{locale === 'ko' ? '이번 단계 핵심 포커스' : 'Current Focus Areas'}</h3>
            </div>
            <div className="mt-4 space-y-3">
              {selectedProject.focusAreas.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3">
                  <ArrowRightCircle className="mt-0.5 h-4 w-4 text-navy-500" />
                  <p className="text-sm text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr]">
        <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-navy-500" />
            <h3 className="text-lg font-bold text-navy-900">{locale === 'ko' ? 'KPI 운영 패널' : 'KPI Operating Panel'}</h3>
          </div>
          <div className="grid gap-4">
            {selectedProject.kpis.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-gold-500" />
            <h3 className="text-lg font-bold text-navy-900">{locale === 'ko' ? '의사결정 패널' : 'Decision Panel'}</h3>
          </div>
          <div className="mt-4 space-y-4">
            {selectedProject.decisions.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-navy-900">{item.title}</h4>
                    <p className="mt-2 text-sm text-slate-600">{item.note}</p>
                  </div>
                  <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                    {item.due}
                  </div>
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{item.owner}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-rose-500" />
            <h3 className="text-lg font-bold text-navy-900">{locale === 'ko' ? '리스크 패널' : 'Risk Panel'}</h3>
          </div>
          <div className="mt-4 space-y-4">
            {selectedProject.risks.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-navy-900">{item.title}</h4>
                    <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <RiskBadge level={item.level} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            {locale === 'ko' ? '부서별 역할 및 실행 패널' : 'Department Role & Execution Panels'}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy-900">
            {locale === 'ko' ? '현재 액션 / 다음 액션 / 리스크' : 'Current Actions / Next Actions / Risks'}
          </h2>
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          {selectedProject.departments.map((item) => (
            <div key={item.department} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    {item.department} · {item.executive}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">{item.role}</h3>
                </div>
                <StatusBadge
                  status={
                    item.health === 'Strong'
                      ? 'On Track'
                      : item.health === 'Watch'
                        ? 'Needs Review'
                        : 'At Risk'
                  }
                />
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700">{locale === 'ko' ? '현재 액션' : 'Current Actions'}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {item.currentActions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700">{locale === 'ko' ? '다음 액션' : 'Next Actions'}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {item.nextActions.map((action) => (
                      <li key={action}>{action}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-rose-50 p-4">
                  <p className="text-sm font-semibold text-rose-700">{locale === 'ko' ? '부서 리스크' : 'Department Risks'}</p>
                  <ul className="mt-3 space-y-2 text-sm text-rose-700">
                    {item.risks.map((risk) => (
                      <li key={risk}>{risk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
