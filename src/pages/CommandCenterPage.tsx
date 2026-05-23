import { CommandInput } from '../components/CommandInput';
import { useLocale } from '../context/LocaleContext';

export function CommandCenterPage() {
  const { locale } = useLocale();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? 'CEO 커맨드 센터' : 'CEO Command Center'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '전략 명령 분배' : 'Strategic command distribution'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? 'CEO 지시를 입력하고 AI COO가 상품, 재무, 마케팅, 법무, 엔지니어링에 어떻게 작업을 분배하는지 확인하세요.'
            : 'Submit executive directives and preview how the AI COO routes work across product, finance, marketing, legal, and engineering.'}
        </p>
      </div>
      <CommandInput />
    </div>
  );
}
