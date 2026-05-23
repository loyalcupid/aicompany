import { CalendarClock, User2 } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import type { Project } from '../types';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale } = useLocale();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-navy-900">{project.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{project.summary}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-600">
          <span>{locale === 'ko' ? '실행 진행률' : 'Execution progress'}</span>
          <span>{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} />
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <User2 className="h-4 w-4" />
          <span>{project.owner}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock className="h-4 w-4" />
          <span>{project.due}</span>
        </div>
      </div>
    </div>
  );
}
