import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { OverviewPage } from './pages/OverviewPage';
import { HashLabPage } from './pages/HashLabPage';
import { CollisionPage } from './pages/CollisionPage';
import { EVSimulatorPage } from './pages/EVSimulatorPage';
import { LegacyMD5Page } from './pages/LegacyMD5Page';
import { MigrationPage } from './pages/MigrationPage';
import { AttackSimPage } from './pages/AttackSimPage';
import { RiskPage } from './pages/RiskPage';
import { AuditPage } from './pages/AuditPage';
import { DocumentationPage } from './pages/DocumentationPage';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const pageTitles: Record<string, string> = {
    overview: 'System Overview & Security Studio',
    hash_lab: 'Cryptographic Hash Laboratory',
    collision: 'MD5 Collision Demonstration',
    ev_simulator: 'EV Message Telemetry Simulator',
    legacy_md5: 'Legacy MD5 Integrity Engine',
    migration: 'SHA-3 Migration Gateway Studio',
    attacks: 'Attack Simulation & Interception Lab',
    risk: 'Cryptographic Risk & Compliance Matrix',
    audit: 'Security Audit Journal & Event Logs',
    docs: 'Engineering & Protocol Documentation',
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />;
      case 'hash_lab':
        return <HashLabPage />;
      case 'collision':
        return <CollisionPage />;
      case 'ev_simulator':
        return <EVSimulatorPage />;
      case 'legacy_md5':
        return <LegacyMD5Page />;
      case 'migration':
        return <MigrationPage />;
      case 'attacks':
        return <AttackSimPage />;
      case 'risk':
        return <RiskPage />;
      case 'audit':
        return <AuditPage />;
      case 'docs':
        return <DocumentationPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] dark:bg-midnight-950 text-slate-900 dark:text-slate-100 flex transition-colors">
      {/* Sidebar (fixed 240px on lg, drawer on mobile) */}
      <Sidebar
        currentPage={currentPage}
        onSelectPage={setCurrentPage}
        isOpenMobile={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-[240px] flex flex-col min-h-screen">
        <TopNav
          currentPageTitle={pageTitles[currentPage] || 'Dashboard'}
          onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
        />
        <main className="flex-1 flex flex-col">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
