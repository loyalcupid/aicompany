import { Bell, Menu, Search, Sparkles } from 'lucide-react';
import { navItems } from '../data/mockData';
import type { PageKey } from '../types';

interface TopbarProps {
  activePage: PageKey;
  onOpenMobile: () => void;
}

export function Topbar({ activePage, onOpenMobile }: TopbarProps) {
  const current = navItems.find((item) => item.key === activePage);

  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            className="rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              AI Agency Company Dashboard
            </p>
            <h2 className="mt-1 text-2xl font-bold text-navy-950">{current?.label}</h2>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="hidden min-w-[260px] items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <span className="text-sm text-slate-500">Search AI reports, tasks, departments...</span>
          </div>
          <div className="hidden rounded-2xl border border-gold-200 bg-gold-50 px-4 py-3 text-sm font-semibold text-gold-700 xl:flex">
            <Sparkles className="mr-2 h-4 w-4" />
            Investor-ready mode enabled
          </div>
          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm transition hover:bg-slate-50"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
