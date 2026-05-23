import { CommandInput } from '../components/CommandInput';

export function CommandCenterPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CEO Command Center</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Strategic command distribution</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Submit executive directives and preview how the AI COO routes work across product, finance,
          marketing, legal, and engineering.
        </p>
      </div>
      <CommandInput />
    </div>
  );
}
