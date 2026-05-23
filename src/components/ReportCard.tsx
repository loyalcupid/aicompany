import { FileBarChart } from 'lucide-react';
import type { ReportItem } from '../types';

interface ReportCardProps {
  report: ReportItem;
}

export function ReportCard({ report }: ReportCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-panel">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-navy-50 p-3 text-navy-700">
          <FileBarChart className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            <span>{report.category}</span>
            <span className="text-slate-400">{report.generatedAt}</span>
          </div>
          <h3 className="mt-2 text-lg font-bold text-navy-900">{report.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{report.summary}</p>
        </div>
      </div>
    </div>
  );
}
