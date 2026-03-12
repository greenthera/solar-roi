// ─── Application Root ─────────────────────────────────────────────────────────

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Calculator } from './pages/Calculator';
import { Settings } from './pages/Settings';
import { About } from './pages/About';
import { useSettings } from './hooks/useSettings';
import type { Page } from './components/Sidebar';
import { I18nProvider } from './i18n';

const AppShell: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('calculator');
  const settingsHook = useSettings();
  const { settings } = settingsHook;

  const renderPage = () => {
    switch (currentPage) {
      case 'calculator':
        return <Calculator settings={settings} />;
      case 'settings':
        return <Settings settingsHook={settingsHook} />;
      case 'about':
        return <About />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      companyName={settings.companyName}
      logoBase64={settings.logoBase64}
      primaryColor={settings.primaryColor}
    >
      {renderPage()}
    </Layout>
  );
};

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}
