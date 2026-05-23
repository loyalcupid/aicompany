import { ShieldAlert } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { getDashboardRisks } from '../data/mockData';
import { RiskBadge } from '../components/RiskBadge';

export function LegalPage() {
  const { locale } = useLocale();
  const legalRisks = [
    ...getDashboardRisks(locale),
    {
      title: locale === 'ko' ? '고객 이미지 업로드 약관 필요' : 'Customer image upload terms required',
      description:
        locale === 'ko'
          ? '사용자 제출 미디어 흐름에는 사용, 모더레이션, 삭제 관련 약관이 필요합니다.'
          : 'User-submitted media flows need explicit usage, moderation, and deletion terms.',
      level: 'High' as const,
    },
    {
      title: locale === 'ko' ? '파트너십 계약서 검토 필요' : 'Partnership contract review required',
      description:
        locale === 'ko'
          ? '병원 및 B2B 제안서 문구는 외부 공유 전에 계약 관점 정리가 필요합니다.'
          : 'Hospital and B2B proposal language should be reconciled before external sharing.',
      level: 'Medium' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '컴플라이언스 워치타워' : 'Compliance Watchtower'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '법무 & 리스크' : 'Legal & Risk'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '법무, 개인정보, 광고, 파트너십 리스크를 경영진 액션 관점에서 정리했습니다.'
            : 'Legal, privacy, advertising, and partnership risks surfaced for executive action.'}
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {legalRisks.map((risk) => (
          <div key={risk.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-rose-50 p-3 text-rose-600">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{risk.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{risk.description}</p>
                </div>
              </div>
              <RiskBadge level={risk.level} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
