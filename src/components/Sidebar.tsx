import { Building2, ChevronLeft, X } from 'lucide-react';
import { getNavItems } from '../data/mockData';
import type { Locale, PageKey } from '../types';

interface SidebarProps {
  activePage: PageKey;
  locale: Locale;
  onSelectPage: (page: PageKey) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ activePage, locale, onSelectPage, mobileOpen, onCloseMobile }: SidebarProps) {
  const navItems = getNavItems(locale);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/50 transition lg:hidden ${mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onCloseMobile}
      />
      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-[290px] flex-col border-r border-white/10 bg-navy-900 text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gold-400/15 p-3 text-gold-300">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-300">AI Agency</p>
              <h1 className="text-lg font-bold leading-tight">
                {locale === 'ko' ? '컴퍼니 대시보드' : 'Company Dashboard'}
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-5">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">CEO</p>
            <p className="mt-2 text-lg font-bold">Yang Ho Kim</p>
            <p className="mt-1 text-sm text-slate-300">
              {locale === 'ko' ? '버추얼 AI 운영 회사 오케스트레이터' : 'Virtual AI-operated company orchestrator'}
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 pb-6">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.key;
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPage(item.key);
                      onCloseMobile();
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                      active
                        ? 'bg-white text-navy-900 shadow-lg shadow-black/10'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? 'text-gold-600' : 'text-slate-400'}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.label}</p>
                      <p className={`truncate text-xs ${active ? 'text-slate-500' : 'text-slate-400'}`}>
                        {item.sublabel}
                      </p>
                    </div>
                    {active && <ChevronLeft className="h-4 w-4 rotate-180 text-gold-600" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
