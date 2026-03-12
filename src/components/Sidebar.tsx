// ─── Sidebar Navigation ───────────────────────────────────────────────────────

import React from 'react';
import { Sun, Calculator, Settings, Info, Menu, X, type LucideIcon } from 'lucide-react';
import { useTranslation } from '../i18n';

export type Page = 'calculator' | 'settings' | 'about';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  companyName: string;
  logoBase64: string;
  primaryColor: string;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  companyName,
  logoBase64,
  primaryColor,
  isOpen,
  onToggle,
}) => {
  const { t } = useTranslation();
  const navItems: { id: Page; label: string; Icon: LucideIcon }[] = [
    { id: 'calculator', label: t.nav.calculator, Icon: Calculator },
    { id: 'settings', label: t.nav.settings, Icon: Settings },
    { id: 'about', label: t.nav.about, Icon: Info },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 h-full w-64 bg-slate-900 text-white z-30
          flex flex-col transition-transform duration-300
          lg:static lg:translate-x-0
          ${t.dir === 'rtl' ? 'right-0' : 'left-0'}
          ${isOpen ? 'translate-x-0' : t.dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'}
        `}
      >
        {/* Logo / Brand */}
        <div
          className="flex items-center gap-3 px-5 py-5 border-b border-slate-700"
          style={{ borderBottomColor: primaryColor + '40' }}
        >
          {logoBase64 ? (
            <img
              src={logoBase64}
              alt="Company logo"
              className="w-9 h-9 rounded-lg object-contain bg-white p-0.5"
            />
          ) : (
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: primaryColor }}
            >
              <Sun size={20} className="text-white" />
            </div>
          )}
          <div className="overflow-hidden">
            <p className="font-semibold text-sm leading-tight truncate">
              {companyName || 'Solar Pro'}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{t.nav.calculator}</p>
          </div>

          {/* Close button (mobile) */}
          <button
            onClick={onToggle}
            className={`lg:hidden text-slate-400 hover:text-white ${t.dir === 'rtl' ? 'mr-auto' : 'ml-auto'}`}
            aria-label={t.common.close}
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map(({ id, label, Icon }) => {
            const active = currentPage === id;
            return (
              <button
                key={id}
                onClick={() => {
                  onNavigate(id);
                  if (isOpen) onToggle();
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm
                  transition-all duration-150 text-left
                  ${active
                    ? 'text-white font-medium'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }
                `}
                style={active ? { backgroundColor: primaryColor + '25', color: primaryColor } : {}}
              >
                <Icon size={18} />
                {label}
                {active && (
                  <span
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-800 space-y-1">
          <p className="text-xs text-slate-500 text-center">
            {t.nav.title} v1.0
          </p>
          <p className="text-xs text-slate-600 text-center">
            {t.nav.offline}
          </p>
          <p className="text-xs text-slate-600 text-center mt-1">
            {t.nav.developed}{' '}
            <a
              href="https://shivantra.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors underline underline-offset-2"
            >
              Shivantra
            </a>
          </p>
        </div>
      </aside>

      {/* Mobile hamburger trigger (shown in header when sidebar is closed) */}
      <button
        onClick={onToggle}
        className={`lg:hidden fixed top-4 z-10 bg-slate-900 text-white p-2 rounded-lg shadow-lg ${t.dir === 'rtl' ? 'right-4' : 'left-4'}`}
        aria-label={t.nav.calculator}
      >
        <Menu size={20} />
      </button>
    </>
  );
};
