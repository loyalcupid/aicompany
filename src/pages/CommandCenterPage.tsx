import { CommandInput } from '../components/CommandInput';
import { useLocale } from '../context/LocaleContext';
import { useProject } from '../context/ProjectContext';
import { getProjectWorkspace } from '../data/mockData';

export function CommandCenterPage() {
  const { locale } = useLocale();
  const { selectedProjectId } = useProject();
  const workspace = getProjectWorkspace(locale, selectedProjectId);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? 'CEO 커맨드 센터' : 'CEO Command Center'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '프로젝트 연동형 전략 명령 분배' : 'Project-Linked Strategic Command Distribution'}
        </h1>
        <p className="mt-2 max-w-4xl text-sm text-slate-600">
          {locale === 'ko'
            ? `${workspace.title}를 기준으로 CEO 명령을 입력하면, AI COO가 관련 부서의 실제 실행 항목으로 분해합니다.`
            : `Enter CEO directives against ${workspace.title}, and the AI COO will break them into real execution actions across the company.`}
        </p>
      </div>
      <CommandInput />
    </div>
  );
}
