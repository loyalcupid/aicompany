import { useMemo, useState } from 'react';
import { SendHorizonal, Sparkles } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useProject } from '../context/ProjectContext';
import { getProjectWorkspace, getProjects } from '../data/mockData';

const departmentKeywordRules = [
  { terms: ['coffee', 'atlas', 'product', 'recommendation', 'user', 'launch'], targets: ['COO', 'CTO', 'CMO', 'Data'] },
  { terms: ['app', 'firebase', 'database', 'development', 'web', 'system', 'upload'], targets: ['CTO'] },
  { terms: ['marketing', 'blog', 'ad', 'instagram', 'campaign', 'growth'], targets: ['CMO'] },
  { terms: ['revenue', 'cost', 'margin', 'finance', 'pricing', 'subscription'], targets: ['CFO'] },
  { terms: ['legal', 'privacy', 'terms', 'compliance', 'consent'], targets: ['Legal'] },
];

export function CommandInput() {
  const { locale } = useLocale();
  const { selectedProjectId, setSelectedProjectId } = useProject();
  const projects = getProjects(locale);
  const selectedWorkspace = getProjectWorkspace(locale, selectedProjectId);

  const departmentOptions =
    locale === 'ko'
      ? ['전체 부서', 'COO / 운영', 'CTO / R&D', 'CMO / 마케팅', 'CFO / 재무', 'Legal / 컴플라이언스', 'Data / 분석']
      : ['All Departments', 'COO / Operations', 'CTO / R&D', 'CMO / Marketing', 'CFO / Finance', 'Legal / Compliance', 'Data / Analytics'];
  const priorityOptions = locale === 'ko' ? ['높음', '보통', '낮음'] : ['High Priority', 'Medium Priority', 'Low Priority'];

  const [command, setCommand] = useState('');
  const [department, setDepartment] = useState(departmentOptions[0]);
  const [priority, setPriority] = useState(priorityOptions[0]);
  const [submittedCommand, setSubmittedCommand] = useState('');

  const distributedTasks = useMemo(() => {
    if (!submittedCommand) {
      return [];
    }

    const lowered = submittedCommand.toLowerCase();
    const departmentSet = new Set<string>();

    departmentKeywordRules.forEach(({ terms, targets }) => {
      if (terms.some((term) => lowered.includes(term))) {
        targets.forEach((target) => departmentSet.add(target));
      }
    });

    if (selectedProjectId === 'coffee-atlas-commercialization') {
      ['COO', 'CTO', 'CMO', 'CFO', 'Legal', 'Data'].forEach((target) => departmentSet.add(target));
    }

    if (departmentSet.size === 0) {
      ['COO', 'CTO'].forEach((target) => departmentSet.add(target));
    }

    return selectedWorkspace.departments
      .filter((item) => departmentSet.has(item.department))
      .map((item) => ({
        department: item.department,
        executive: item.executive,
        tasks:
          item.department === 'COO'
            ? [
                locale === 'ko' ? 'CEO 목표를 부서별 실행 계획으로 분해' : 'Break the CEO objective into department-level execution plans',
                locale === 'ko' ? '이번 주 우선순위와 의존성 재정렬' : 'Reprioritize weekly work and dependencies',
              ]
            : item.department === 'CTO'
              ? [
                  locale === 'ko' ? 'MVP 범위와 기술 작업 목록 잠금' : 'Lock MVP feature scope and technical workstream',
                  locale === 'ko' ? '상용화에 필요한 핵심 기능 개발 항목 분리' : 'Separate the must-ship commercialization features',
                ]
              : item.department === 'CMO'
                ? [
                    locale === 'ko' ? '타깃 사용자용 메시지와 채널 실험 설계' : 'Shape target-user messaging and acquisition experiments',
                    locale === 'ko' ? '런칭 콘텐츠 우선순위 결정' : 'Prioritize launch content and campaign assets',
                  ]
                : item.department === 'CFO'
                  ? [
                      locale === 'ko' ? '가격 모델과 CAC 가설 점검' : 'Pressure-test pricing and CAC assumptions',
                      locale === 'ko' ? '손익분기 가정 업데이트' : 'Refresh break-even assumptions',
                    ]
                  : item.department === 'Legal'
                    ? [
                        locale === 'ko' ? '약관, 동의, 업로드 정책 리스크 검토' : 'Review terms, consent, and upload-policy risk',
                        locale === 'ko' ? '출시 전 필수 법무 블로커 정리' : 'List launch-blocking legal items',
                      ]
                    : [
                        locale === 'ko' ? 'KPI 및 이벤트 추적 구조 설계' : 'Define KPI and event tracking structure',
                        locale === 'ko' ? '상용화 검증용 주간 리포트 포맷 설계' : 'Prepare a weekly commercialization review format',
                      ],
      }));
  }, [locale, selectedProjectId, selectedWorkspace.departments, submittedCommand]);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CEO Directives</p>
        <h2 className="mt-2 text-2xl font-bold text-navy-900">
          {locale === 'ko' ? 'Yang Ho Kim 커맨드 콘솔' : 'Yang Ho Kim Command Console'}
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {locale === 'ko'
            ? '프로젝트를 선택하고 CEO 명령을 입력하면 AI COO가 관련 부서별 실행 항목으로 분해합니다.'
            : 'Choose a project and enter a CEO command. The AI COO will break it down into department-level execution actions.'}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px_220px]">
        <textarea
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          rows={8}
          placeholder={
            locale === 'ko'
              ? '예: 커피 아틀라스 상용화 및 대중화를 시작하고, MVP 범위와 초기 유입 전략을 이번 주 안에 확정해줘.'
              : 'e.g. Start Coffee Atlas commercialization and lock the MVP scope plus early acquisition strategy this week.'
          }
          className="min-h-[220px] rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 outline-none transition focus:border-navy-300 focus:bg-white"
        />
        <div className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">{locale === 'ko' ? '프로젝트' : 'Project'}</span>
            <select
              value={selectedProjectId}
              onChange={(event) => setSelectedProjectId(event.target.value as typeof selectedProjectId)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-navy-300 focus:bg-white"
            >
              {projects.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">{locale === 'ko' ? '부서' : 'Department'}</span>
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-navy-300 focus:bg-white"
            >
              {departmentOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">{locale === 'ko' ? '우선순위' : 'Priority'}</span>
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-navy-300 focus:bg-white"
            >
              {priorityOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setSubmittedCommand(command.trim())}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            <SendHorizonal className="h-4 w-4" />
            {locale === 'ko' ? '명령 전송' : 'Send Command'}
          </button>
        </div>
      </div>

      {submittedCommand && (
        <div className="mt-6 rounded-3xl border border-gold-200 bg-gold-50/70 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white p-2 text-gold-600 shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="w-full">
              <p className="text-sm font-semibold text-navy-900">
                {locale === 'ko'
                  ? 'AI COO가 명령을 분석하고 선택한 프로젝트 기준으로 부서별 실행 태스크를 배분했습니다.'
                  : 'The AI COO analyzed your command and distributed project-specific execution tasks across the company.'}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {locale === 'ko' ? '프로젝트' : 'Project'}: {selectedWorkspace.title} · {locale === 'ko' ? '부서' : 'Department'}: {department} · {locale === 'ko' ? '우선순위' : 'Priority'}: {priority}
              </p>
              <div className="mt-4 grid gap-4 xl:grid-cols-2">
                {distributedTasks.map((item) => (
                  <div key={item.department} className="rounded-2xl border border-white/70 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                      {item.department} · {item.executive}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {item.tasks.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
