import { projects } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';

export function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Execution Board</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Projects</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Company-wide initiatives managed by AI executives with clear progress, ownership, and execution health.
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
