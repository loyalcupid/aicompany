import { useLocale } from '../context/LocaleContext';
import { getMeetingReports } from '../data/mockData';
import { MeetingReportCard } from '../components/MeetingReportCard';

export function MeetingPage() {
  const { locale } = useLocale();
  const meetingReports = getMeetingReports(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '주간 임원 싱크' : 'Weekly Executive Sync'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '임원 회의' : 'Executive Meeting'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? 'Coffee Atlas 중심 주간 운영 리뷰와 부서별 결론을 확인합니다.'
            : 'Review the weekly operating summary and outcomes from each executive function.'}
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {meetingReports.map((item) => (
          <MeetingReportCard key={`${item.department}-${item.executive}`} item={item} />
        ))}
      </div>
    </div>
  );
}
