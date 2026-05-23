import { useLocale } from '../context/LocaleContext';

interface RiskBadgeProps {
  level: 'Low' | 'Medium' | 'High' | 'Critical';
}

const riskClasses: Record<RiskBadgeProps['level'], string> = {
  Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 ring-amber-200',
  High: 'bg-orange-50 text-orange-700 ring-orange-200',
  Critical: 'bg-rose-50 text-rose-700 ring-rose-200',
};

const koRisk = {
  Low: '낮음',
  Medium: '보통',
  High: '높음',
  Critical: '치명적',
};

export function RiskBadge({ level }: RiskBadgeProps) {
  const { locale } = useLocale();

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${riskClasses[level]}`}
    >
      {locale === 'ko' ? koRisk[level] : level}
    </span>
  );
}
