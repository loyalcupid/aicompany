import { useLocale } from '../context/LocaleContext';

interface StatusBadgeProps {
  status: string;
}

const statusClasses: Record<string, string> = {
  Online: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Focused: 'bg-blue-50 text-blue-700 ring-blue-200',
  Reviewing: 'bg-amber-50 text-amber-700 ring-amber-200',
  'At Risk': 'bg-rose-50 text-rose-700 ring-rose-200',
  'On Track': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'Needs Review': 'bg-amber-50 text-amber-700 ring-amber-200',
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Optimizing: 'bg-blue-50 text-blue-700 ring-blue-200',
  Draft: 'bg-slate-100 text-slate-600 ring-slate-200',
  Ready: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Negotiating: 'bg-amber-50 text-amber-700 ring-amber-200',
};

const koStatus: Record<string, string> = {
  Online: '온라인',
  Focused: '집중',
  Reviewing: '검토 중',
  'At Risk': '리스크',
  'On Track': '정상 진행',
  'Needs Review': '검토 필요',
  Active: '활성',
  Optimizing: '최적화 중',
  Draft: '초안',
  Ready: '준비 완료',
  Negotiating: '협상 중',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { locale } = useLocale();

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusClasses[status] ?? 'bg-slate-100 text-slate-700 ring-slate-200'
      }`}
    >
      {locale === 'ko' ? koStatus[status] ?? status : status}
    </span>
  );
}
