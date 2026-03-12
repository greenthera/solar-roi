// ─── Main Application Layout ──────────────────────────────────────────────────

import React, { useState } from 'react';
import { Sidebar, type Page } from './Sidebar';
import { LanguageSelector } from './LanguageSelector';
import { useTranslation } from '../i18n';

interface LayoutProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  companyName: string;
  logoBase64: string;
  primaryColor: string;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  onNavigate,
  companyName,
  logoBase64,
  primaryColor,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50" dir={t.dir}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        companyName={companyName}
        logoBase64={logoBase64}
        primaryColor={primaryColor}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
      />

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto min-w-0">
        {/* Top bar (visible on mobile to provide context) */}
        <div className="lg:hidden h-14" /> {/* spacer for fixed hamburger */}
        <div className="p-4 md:p-6 lg:p-8">
          <div className="mb-5 flex items-center justify-end">
            <LanguageSelector />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};
