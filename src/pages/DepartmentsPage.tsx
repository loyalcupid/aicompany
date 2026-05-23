import { departments } from '../data/mockData';
import { DepartmentCard } from '../components/DepartmentCard';

export function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">AI Executive Board</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">AI Departments</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Cross-functional AI leaders with operational missions, live workstreams, and executive summaries.
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {departments.map((department) => (
          <DepartmentCard key={department.name} department={department} />
        ))}
      </div>
    </div>
  );
}
