// ─── Company Settings Hook ────────────────────────────────────────────────────
// Loads settings from localStorage, exposes save helpers, and applies
// the company's primary brand color as a CSS custom property on <html>.

import { useState, useEffect, useCallback } from 'react';
import {
  loadSettings,
  saveSettings,
  DEFAULT_SETTINGS,
  type CompanySettings,
} from '../utils/storage';

export interface UseSettingsReturn {
  settings: CompanySettings;
  updateSettings: (patch: Partial<CompanySettings>) => void;
  saveAndPersist: (patch?: Partial<CompanySettings>) => void;
  resetToDefaults: () => void;
}

/** Apply brand colors to CSS custom properties so all themed components react */
function applyBrandColors(primary: string, secondary: string) {
  const root = document.documentElement;
  root.style.setProperty('--color-brand-primary', primary);
  root.style.setProperty('--color-brand-secondary', secondary);
}

export function useSettings(): UseSettingsReturn {
  const [settings, setSettings] = useState<CompanySettings>(() => loadSettings());

  // On mount, apply whatever is in storage
  useEffect(() => {
    applyBrandColors(settings.primaryColor, settings.secondaryColor);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const updateSettings = useCallback((patch: Partial<CompanySettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      applyBrandColors(next.primaryColor, next.secondaryColor);
      return next;
    });
  }, []);

  const saveAndPersist = useCallback(
    (patch?: Partial<CompanySettings>) => {
      setSettings((prev) => {
        const next = patch ? { ...prev, ...patch } : prev;
        saveSettings(next);
        applyBrandColors(next.primaryColor, next.secondaryColor);
        return next;
      });
    },
    []
  );

  const resetToDefaults = useCallback(() => {
    const fresh = { ...DEFAULT_SETTINGS };
    setSettings(fresh);
    saveSettings(fresh);
    applyBrandColors(fresh.primaryColor, fresh.secondaryColor);
  }, []);

  return { settings, updateSettings, saveAndPersist, resetToDefaults };
}
