import { Save } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';

export function SettingsPage() {
  const { locale } = useLocale();
  const fields = [
    { label: locale === 'ko' ? '회사명' : 'Company Name', value: 'AI Agency Company' },
    { label: locale === 'ko' ? 'CEO 이름' : 'CEO Name', value: 'Yang Ho Kim' },
    {
      label: locale === 'ko' ? '주요 사업' : 'Main Business',
      value:
        locale === 'ko'
          ? 'AI 운영 벤처 스튜디오 & 디지털 제품 회사'
          : 'AI-operated venture studio & digital product company',
    },
    { label: locale === 'ko' ? '기본 통화' : 'Default Currency', value: 'KRW (₩)' },
    { label: locale === 'ko' ? '대시보드 테마' : 'Dashboard Theme', value: locale === 'ko' ? '프리미엄 네이비 & 골드' : 'Premium Navy & Gold' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '시스템 환경설정' : 'System Preferences'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">{locale === 'ko' ? '설정' : 'Settings'}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '회사 정보, 기본값, AI 인력 운영 방식을 조정하는 설정 패널입니다.'
            : 'Editable-looking configuration panel for company identity, defaults, and AI staffing behavior.'}
        </p>
      </div>

      <div className="max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
        <div className="grid gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field.label} className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">{field.label}</span>
              <input
                defaultValue={field.value}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-navy-300 focus:bg-white"
              />
            </label>
          ))}
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">
              {locale === 'ko' ? 'AI 인력 토글' : 'AI Staff Toggle'}
            </span>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  {locale === 'ko' ? '자율 AI 인력 활성화' : 'Enable autonomous AI staffing'}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {locale === 'ko'
                    ? '모든 AI 임원 에이전트가 활성 상태로 대시보드에 표시됩니다.'
                    : 'All executive agents remain active and visible on dashboard.'}
                </p>
              </div>
              <div className="h-7 w-12 rounded-full bg-navy-900 p-1">
                <div className="ml-auto h-5 w-5 rounded-full bg-white" />
              </div>
            </div>
          </label>
        </div>
        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          <Save className="h-4 w-4" />
          {locale === 'ko' ? '설정 저장' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
}
