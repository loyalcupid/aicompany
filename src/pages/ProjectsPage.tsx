import { useLocale } from '../context/LocaleContext';
import { getProjects } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';

export function ProjectsPage() {
  const { locale } = useLocale();
  const projects = getProjects(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '실행 보드' : 'Execution Board'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">{locale === 'ko' ? '프로젝트' : 'Projects'}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? 'AI 임원진이 관리하는 전사 프로젝트의 진행률, 담당자, 실행 상태를 한눈에 보여줍니다.'
            : 'Company-wide initiatives managed by AI executives with clear progress, ownership, and execution health.'}
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}
