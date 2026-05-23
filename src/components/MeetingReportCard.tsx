import { ClipboardList } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import type { MeetingReport } from '../types';

interface MeetingReportCardProps {
  item: MeetingReport;
}

export function MeetingReportCard({ item }: MeetingReportCardProps) {
  const { locale } = useLocale();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-gold-50 p-3 text-gold-600">
          <ClipboardList className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
            {item.department} · {item.executive}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
          <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            {locale === 'ko' ? '결론' : 'Outcome'}: {item.outcome}
          </div>
        </div>
      </div>
    </div>
  );
}
