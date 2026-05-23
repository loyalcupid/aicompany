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
            ? '운영 미션, 라이브 워크스트림, 임원 요약을 가진 AI 리더들을 확인할 수 있습니다.'
            : 'Cross-functional AI leaders with operational missions, live workstreams, and executive summaries.'}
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
