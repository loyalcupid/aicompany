import { useLocale } from '../context/LocaleContext';
import { getReports } from '../data/mockData';
import { ReportCard } from '../components/ReportCard';

export function ReportsPage() {
  const { locale } = useLocale();
  const reports = getReports(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? 'AI 생성 인사이트' : 'AI Generated Insights'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">{locale === 'ko' ? '리포트' : 'Reports'}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '프로젝트 운영, KPI, 메시지, 법무 검토 관련 AI 보고서를 확인합니다.'
            : 'Browse AI-generated reviews across operations, KPI design, messaging, and legal readiness.'}
        </p>
      </div>
      <div className="grid gap-4">
        {reports.map((report) => (
          <ReportCard key={report.title} report={report} />
        ))}
      </div>
    </div>
  );
}
