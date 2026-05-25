import { useLocale } from '../context/LocaleContext';
import { getDepartments } from '../data/mockData';
import { DepartmentCard } from '../components/DepartmentCard';

export function DepartmentsPage() {
  const { locale } = useLocale();
  const departments = getDepartments(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? 'AI 임원 보드' : 'AI Executive Board'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? 'AI 부서' : 'AI Departments'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '현재 프로젝트 운영에 참여하는 AI 리더들의 역할, 진행 상황, 리포트 요약을 확인할 수 있습니다.'
            : 'Review each AI leader’s mission, active workstream, and operating report summary.'}
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {departments.map((department) => (
          <DepartmentCard key={department.name} department={department} />
        ))}
      </div>
    </div>
  );
}
