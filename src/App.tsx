import { useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { LocaleProvider, useLocale } from './context/LocaleContext';
import { ProjectProvider } from './context/ProjectContext';
import type { PageKey } from './types';
import { DashboardPage } from './pages/DashboardPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { CommandCenterPage } from './pages/CommandCenterPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { MeetingPage } from './pages/MeetingPage';
import { ReportsPage } from './pages/ReportsPage';
import { FinancePage } from './pages/FinancePage';
import { MarketingPage } from './pages/MarketingPage';
import { RndPage } from './pages/RndPage';
import { SourcingPage } from './pages/SourcingPage';
import { LegalPage } from './pages/LegalPage';
import { SettingsPage } from './pages/SettingsPage';

function AppShell() {
  const [activePage, setActivePage] = useState<PageKey>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale } = useLocale();

  const page = useMemo(() => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'departments':
        return <DepartmentsPage />;
      case 'command':
        return <CommandCenterPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'meeting':
        return <MeetingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'finance':
        return <FinancePage />;
      case 'marketing':
        return <MarketingPage />;
      case 'rnd':
        return <RndPage />;
      case 'sourcing':
        return <SourcingPage />;
      case 'legal':
        return <LegalPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  }, [activePage]);

  return (
    <div className="min-h-screen bg-mesh-light">
      <Sidebar
        activePage={activePage}
        locale={locale}
        onSelectPage={setActivePage}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="lg:pl-[290px]">
        <Topbar activePage={activePage} locale={locale} onOpenMobile={() => setMobileOpen(true)} />
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1600px]">{page}</div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <LocaleProvider>
      <ProjectProvider>
        <AppShell />
      </ProjectProvider>
    </LocaleProvider>
  );
}

export default App;
