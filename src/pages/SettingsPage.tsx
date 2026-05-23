import { Save } from 'lucide-react';

const fields = [
  { label: 'Company Name', value: 'AI Agency Company' },
  { label: 'CEO Name', value: 'Yang Ho Kim' },
  { label: 'Main Business', value: 'AI-operated venture studio & digital product company' },
  { label: 'Default Currency', value: 'KRW (₩)' },
  { label: 'Dashboard Theme', value: 'Premium Navy & Gold' },
];

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">System Preferences</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Settings</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Editable-looking configuration panel for company identity, defaults, and AI staffing behavior.
        </p>
      </div>

      <div className="max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
        <div className="grid gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field.label} className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">{field.label}</span>
              <input
                defaultValue={field.value}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-navy-300 focus:bg-white"
              />
            </label>
          ))}
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">AI Staff Toggle</span>
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-navy-900">Enable autonomous AI staffing</p>
                <p className="mt-1 text-xs text-slate-500">All executive agents remain active and visible on dashboard.</p>
              </div>
              <div className="h-7 w-12 rounded-full bg-navy-900 p-1">
                <div className="ml-auto h-5 w-5 rounded-full bg-white" />
              </div>
            </div>
          </label>
        </div>
        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          <Save className="h-4 w-4" />
          Save Preferences
        </button>
      </div>
    </div>
  );
}
