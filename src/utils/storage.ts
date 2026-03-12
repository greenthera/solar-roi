// ─── localStorage Persistence Layer ──────────────────────────────────────────
// Typed wrappers around localStorage for all app data.

export interface CompanySettings {
  // Company Profile
  companyName: string;
  logoBase64: string;       // data URL from FileReader
  address: string;
  email: string;
  phone: string;
  website: string;

  // Branding
  primaryColor: string;     // hex color e.g. "#f59e0b"
  secondaryColor: string;
  footerText: string;

  // Country / Region
  country: string;          // key into countries.json
  currency: string;         // ISO code e.g. "USD"
  currencySymbol: string;   // display symbol e.g. "$"
  defaultElectricityPrice: number;

  // Solar Assumptions (defaults pre-filled in calculator)
  systemLifetime: number;
  panelDegradation: number;  // % per year
  systemLosses: number;      // % (info only for now)
  specificYield: number;     // kWh/kWp/year

  // Financial Assumptions
  electricityInflation: number; // % per year
  discountRate: number;          // % (for NPV if extended)
  defaultCostPerKW: number;
}

export const DEFAULT_SETTINGS: CompanySettings = {
  companyName: 'Solar Pro',
  logoBase64: '',
  address: '123 Solar Street, Sunnyville',
  email: 'info@solarpro.com',
  phone: '+1 (555) 000-1234',
  website: 'https://solarpro.com',

  primaryColor: '#f59e0b',
  secondaryColor: '#0ea5e9',
  footerText: 'Powered by Solar Pro — Clean Energy Solutions',

  country: 'usa',
  currency: 'USD',
  currencySymbol: '$',
  defaultElectricityPrice: 0.14,

  systemLifetime: 25,
  panelDegradation: 0.5,
  systemLosses: 14,
  specificYield: 1500,

  electricityInflation: 3,
  discountRate: 5,
  defaultCostPerKW: 1000,
};

const SETTINGS_KEY = 'solar_roi_settings';

/** Load settings from localStorage, falling back to defaults */
export function loadSettings(): CompanySettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    // Merge with defaults so new fields added in updates get default values
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

/** Persist settings to localStorage */
export function saveSettings(settings: CompanySettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

/** Export settings as a downloadable JSON file */
export function exportSettings(settings: CompanySettings): void {
  const blob = new Blob([JSON.stringify(settings, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'solar-roi-settings.json';
  a.click();
  URL.revokeObjectURL(url);
}

/** Read and parse an imported settings JSON file */
export function importSettings(file: File): Promise<CompanySettings> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        resolve({ ...DEFAULT_SETTINGS, ...parsed });
      } catch {
        reject(new Error('Invalid settings file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
