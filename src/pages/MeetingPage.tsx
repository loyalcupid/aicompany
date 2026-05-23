import { meetingReports } from '../data/mockData';
import { MeetingReportCard } from '../components/MeetingReportCard';

export function MeetingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Weekly Executive Sync</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Executive Meeting</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Consolidated summaries from COO, CTO, CMO, CFO, Product Sourcing, Sales, and Legal leadership.
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {meetingReports.map((item) => (
          <MeetingReportCard key={item.department} item={item} />
        ))}
      </div>
    </div>
  );
}
