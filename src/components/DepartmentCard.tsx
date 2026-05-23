import { Briefcase, Flag, Sparkles } from 'lucide-react';
import type { Department } from '../types';
import { StatusBadge } from './StatusBadge';

interface DepartmentCardProps {
  department: Department;
}

export function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            {department.department}
          </p>
          <h3 className="mt-2 text-xl font-bold text-navy-900">{department.name}</h3>
          <p className="text-sm text-slate-500">{department.role}</p>
        </div>
        <StatusBadge status={department.status} />
      </div>

      <div className="mt-5 space-y-4 text-sm text-slate-600">
        <div className="flex gap-3">
          <Flag className="mt-0.5 h-4 w-4 text-gold-500" />
          <p>{department.mission}</p>
        </div>
        <div className="flex gap-3">
          <Briefcase className="mt-0.5 h-4 w-4 text-navy-500" />
          <div>
            <p className="mb-1 font-semibold text-slate-700">Current tasks</p>
            <ul className="space-y-1">
              {department.currentTasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl bg-slate-50 p-4">
          <Sparkles className="mt-0.5 h-4 w-4 text-gold-500" />
          <div>
            <p className="font-semibold text-slate-700">AI report summary</p>
            <p>{department.reportSummary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
