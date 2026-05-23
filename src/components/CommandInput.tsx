import { useMemo, useState } from 'react';
import { SendHorizonal, Sparkles } from 'lucide-react';

const departmentOptions = [
  'All Departments',
  'Operations / COO',
  'R&D / CTO',
  'Marketing / CMO',
  'Finance / CFO',
  'Product Sourcing',
  'Sales Strategy',
  'Legal & Risk',
];

const priorityOptions = ['High Priority', 'Medium Priority', 'Low Priority'];

const keywordMap = [
  { terms: ['coffee', 'honey & roi', 'product', 'drip', 'cold brew', 'capsule'], targets: ['Product Sourcing', 'CMO', 'CFO'] },
  { terms: ['app', 'firebase', 'database', 'development', 'web', 'system'], targets: ['CTO'] },
  { terms: ['marketing', 'blog', 'ad', 'instagram', 'campaign'], targets: ['CMO'] },
  { terms: ['revenue', 'cost', 'margin', 'finance', 'cashflow'], targets: ['CFO'] },
  { terms: ['legal', 'privacy', 'terms', 'compliance'], targets: ['Legal'] },
];

export function CommandInput() {
  const [command, setCommand] = useState('');
  const [department, setDepartment] = useState(departmentOptions[0]);
  const [priority, setPriority] = useState(priorityOptions[0]);
  const [submittedCommand, setSubmittedCommand] = useState('');

  const relatedDepartments = useMemo(() => {
    if (!submittedCommand) {
      return [];
    }

    const lowered = submittedCommand.toLowerCase();
    const targets = new Set<string>();

    keywordMap.forEach(({ terms, targets: mappedTargets }) => {
      if (terms.some((term) => lowered.includes(term))) {
        mappedTargets.forEach((target) => targets.add(target));
      }
    });

    if (targets.size === 0) {
      targets.add('COO');
      targets.add('Relevant AI Teams');
    }

    return Array.from(targets);
  }, [submittedCommand]);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-panel">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          CEO Directives
        </p>
        <h2 className="mt-2 text-2xl font-bold text-navy-900">Yang Ho Kim Command Console</h2>
        <p className="mt-2 text-sm text-slate-500">
          CEO 명령을 입력하면 AI COO가 관련 부서에 실행 태스크를 분배합니다.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
        <textarea
          value={command}
          onChange={(event) => setCommand(event.target.value)}
          rows={8}
          placeholder="Enter CEO command... e.g. Launch a Honey & Roi corporate coffee gift campaign with stronger margin visibility."
          className="min-h-[220px] rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 outline-none transition focus:border-navy-300 focus:bg-white"
        />
        <div className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">Department</span>
            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-navy-300 focus:bg-white"
            >
              {departmentOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">Priority</span>
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-navy-300 focus:bg-white"
            >
              {priorityOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setSubmittedCommand(command.trim())}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            <SendHorizonal className="h-4 w-4" />
            Send Command
          </button>
        </div>
      </div>

      {submittedCommand && (
        <div className="mt-6 rounded-3xl border border-gold-200 bg-gold-50/70 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white p-2 text-gold-600 shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy-900">
                AI COO analyzed your command and distributed tasks to related AI departments.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Department: {department} · Priority: {priority}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {relatedDepartments.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
