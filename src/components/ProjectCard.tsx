import { CalendarClock, User2 } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import type { Project } from '../types';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: Project;
  selected?: boolean;
  onSelect?: () => void;
}

export function ProjectCard({ project, selected = false, onSelect }: ProjectCardProps) {
  const { locale } = useLocale();

  const content = (
    <div
      className={`rounded-3xl border bg-white p-6 shadow-panel transition ${
        selected ? 'border-navy-300 ring-2 ring-navy-100' : 'border-slate-200'
      } ${onSelect ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-soft' : ''}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{project.category}</p>
          <h3 className="mt-2 text-lg font-bold text-navy-900">{project.name}</h3>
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

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className="w-full text-left">
        {content}
      </button>
    );
  }

  return content;
}
