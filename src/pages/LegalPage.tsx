import { ShieldAlert } from 'lucide-react';
import { dashboardRisks } from '../data/mockData';
import { RiskBadge } from '../components/RiskBadge';

const legalRisks = [
  ...dashboardRisks,
  {
    title: 'Customer image upload terms required',
    description: 'User-submitted media flows need explicit usage, moderation, and deletion terms.',
    level: 'High' as const,
  },
  {
    title: 'Partnership contract review required',
    description: 'Hospital and B2B proposal language should be reconciled before external sharing.',
    level: 'Medium' as const,
  },
];

export function LegalPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Compliance Watchtower</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Legal & Risk</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Legal, privacy, advertising, and partnership risks surfaced for executive action.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {legalRisks.map((risk) => (
          <div key={risk.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-rose-50 p-3 text-rose-600">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{risk.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{risk.description}</p>
                </div>
              </div>
              <RiskBadge level={risk.level} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
