import { ArrowUpRight } from 'lucide-react';
import type { StatItem } from '../types';

interface StatCardProps {
  item: StatItem;
}

const toneClasses: Record<NonNullable<StatItem['tone']>, string> = {
  default: 'from-white to-slate-50 border-slate-200',
  gold: 'from-gold-50 to-white border-gold-200',
  navy: 'from-navy-50 to-white border-navy-200',
};

export function StatCard({ item }: StatCardProps) {
  return (
    <div
      className={`rounded-3xl border bg-gradient-to-br p-5 shadow-panel ${toneClasses[item.tone ?? 'default']}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500">{item.title}</p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900">{item.value}</h3>
        </div>
        <div className="rounded-2xl bg-white/80 p-2 text-navy-700 shadow-sm">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
      <p className="text-sm text-slate-600">{item.change}</p>
    </div>
  );
}
