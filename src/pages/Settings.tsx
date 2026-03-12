import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  Download,
  Globe,
  Palette,
  RotateCcw,
  Save,
  Sun,
  TrendingUp,
  Upload,
} from 'lucide-react';
import countriesData from '../data/countries.json';
import { useTranslation } from '../i18n';
import type { UseSettingsReturn } from '../hooks/useSettings';
import { exportSettings, importSettings } from '../utils/storage';

type CountriesData = Record<string, {
  name: string;
  currency: string;
  currencySymbol: string;
  specificYield: number;
  electricityPrice: number;
  electricityInflation: number;
  co2Factor: number;
}>;

const countries = countriesData as CountriesData;

interface SettingsProps {
  settingsHook: UseSettingsReturn;
}

const Section: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, icon, children }) => (
  <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
    <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/50 px-6 py-4">
      <span className="text-slate-500">{icon}</span>
      <h2 className="text-sm font-semibold text-slate-700">{title}</h2>
    </div>
    <div className="space-y-5 p-6">{children}</div>
  </div>
);

const Field: React.FC<{
  label: string;
  children: React.ReactNode;
  hint?: string;
}> = ({ label, children, hint }) => (
  <div>
    <label className="mb-1.5 block text-xs font-medium text-slate-500">{label}</label>
    {children}
    {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
  </div>
);

const TextInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  rtl: boolean;
}> = ({ value, onChange, placeholder, type = 'text', rtl }) => (
  <input
    type={type}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition-all hover:border-slate-300 focus:border-transparent focus:outline-none focus:ring-2 ${rtl ? 'text-right' : ''}`}
    style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
  />
);

const NumberInput: React.FC<{
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  prefix?: string;
  rtl: boolean;
}> = ({ value, onChange, min, max, step = 1, suffix, prefix, rtl }) => (
  <div className="relative flex items-center">
    {prefix && (
      <span className={`pointer-events-none absolute text-sm text-slate-500 ${rtl ? 'right-3' : 'left-3'}`}>
        {prefix}
      </span>
    )}
    <input
      type="number"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => {
        const nextValue = parseFloat(e.target.value);
        if (!Number.isNaN(nextValue)) onChange(nextValue);
      }}
      className={`w-full rounded-lg border border-slate-200 bg-white py-2.5 text-sm text-slate-800 transition-all hover:border-slate-300 focus:border-transparent focus:outline-none focus:ring-2 ${prefix ? rtl ? 'pr-8 pl-3' : 'pl-8 pr-3' : 'px-3'} ${suffix ? rtl ? 'pl-14' : 'pr-14' : ''} ${rtl ? 'text-right' : ''}`}
      style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
    />
    {suffix && (
      <span className={`pointer-events-none absolute text-xs font-medium text-slate-400 ${rtl ? 'left-3' : 'right-3'}`}>
        {suffix}
      </span>
    )}
  </div>
);

export const Settings: React.FC<SettingsProps> = ({ settingsHook }) => {
  const { settings, updateSettings, saveAndPersist, resetToDefaults } = settingsHook;
  const { t } = useTranslation();
  const [saved, setSaved] = useState(false);
  const [importError, setImportError] = useState('');
  const logoInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const rtl = t.dir === 'rtl';

  const handleSave = () => {
    saveAndPersist();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      updateSettings({ logoBase64: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleCountryChange = (countryKey: string) => {
    const preset = countries[countryKey];
    if (!preset) return;
    updateSettings({
      country: countryKey,
      currency: preset.currency,
      currencySymbol: preset.currencySymbol,
      defaultElectricityPrice: preset.electricityPrice,
      specificYield: preset.specificYield,
      electricityInflation: preset.electricityInflation,
    });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const imported = await importSettings(file);
      saveAndPersist(imported);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
    } catch {
      setImportError(t.settings.importError);
    }
    e.target.value = '';
  };

  const twoCol = 'grid grid-cols-1 gap-4 sm:grid-cols-2';

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t.settings.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{t.settings.subtitle}</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90"
          style={{ backgroundColor: 'var(--color-brand-primary)' }}
        >
          {saved ? <Check size={15} /> : <Save size={15} />}
          {saved ? t.settings.settingsSaved : t.settings.saveSettings}
        </button>
      </div>

      <div className="space-y-5">
        <Section title={t.settings.companyProfile} icon={<Building2 size={16} />}>
          <div className={twoCol}>
            <Field label={t.settings.companyName}>
              <TextInput
                value={settings.companyName}
                onChange={(value) => updateSettings({ companyName: value })}
                placeholder={t.settings.companyNamePlaceholder}
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.logo} hint={t.settings.logoHint}>
              <div className="flex items-center gap-3">
                {settings.logoBase64 ? (
                  <img
                    src={settings.logoBase64}
                    alt={t.settings.logoPreviewAlt}
                    className="h-12 w-12 rounded-lg border border-slate-200 bg-white object-contain p-1"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50">
                    <Upload size={18} className="text-slate-400" />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => logoInputRef.current?.click()}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
                  >
                    {settings.logoBase64 ? t.settings.changeLogo : t.settings.uploadLogo}
                  </button>
                  {settings.logoBase64 && (
                    <button
                      onClick={() => updateSettings({ logoBase64: '' })}
                      className="text-xs font-medium text-red-500 hover:text-red-600"
                    >
                      {t.settings.removeLogo}
                    </button>
                  )}
                </div>
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
              </div>
            </Field>
          </div>

          <Field label={t.settings.address}>
            <TextInput
              value={settings.address}
              onChange={(value) => updateSettings({ address: value })}
              placeholder="123 Solar Street, Sunnyville"
              rtl={rtl}
            />
          </Field>

          <div className={twoCol}>
            <Field label={t.settings.email}>
              <TextInput
                value={settings.email}
                onChange={(value) => updateSettings({ email: value })}
                placeholder="info@company.com"
                type="email"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.phone}>
              <TextInput
                value={settings.phone}
                onChange={(value) => updateSettings({ phone: value })}
                placeholder="+1 (555) 000-1234"
                rtl={rtl}
              />
            </Field>
          </div>

          <Field label={t.settings.website}>
            <TextInput
              value={settings.website}
              onChange={(value) => updateSettings({ website: value })}
              placeholder="https://company.com"
              type="url"
              rtl={rtl}
            />
          </Field>
        </Section>

        <Section title={t.settings.branding} icon={<Palette size={16} />}>
          <div className={twoCol}>
            <Field label={t.settings.primaryColour} hint={t.settings.primaryColourHint}>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => updateSettings({ primaryColor: e.target.value })}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                />
                <TextInput
                  value={settings.primaryColor}
                  onChange={(value) => updateSettings({ primaryColor: value })}
                  placeholder="#f59e0b"
                  rtl={rtl}
                />
              </div>
            </Field>
            <Field label={t.settings.secondaryColour} hint={t.settings.secondaryColourHint}>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) => updateSettings({ secondaryColor: e.target.value })}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                />
                <TextInput
                  value={settings.secondaryColor}
                  onChange={(value) => updateSettings({ secondaryColor: value })}
                  placeholder="#0ea5e9"
                  rtl={rtl}
                />
              </div>
            </Field>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200">
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ backgroundColor: settings.primaryColor }}
            >
              <span className="text-sm font-semibold text-white">{settings.companyName || 'Solar Pro'}</span>
              <span
                className="rounded-full px-2 py-1 text-xs font-medium text-white"
                style={{ backgroundColor: settings.secondaryColor }}
              >
                {t.common.preview}
              </span>
            </div>
            <div className="bg-white px-4 py-3 text-xs text-slate-500">
              {t.settings.brandPreviewHint}
            </div>
          </div>

          <Field label={t.settings.footerText}>
            <TextInput
              value={settings.footerText}
              onChange={(value) => updateSettings({ footerText: value })}
              placeholder={t.settings.footerTextPlaceholder}
              rtl={rtl}
            />
          </Field>
        </Section>

        <Section title={t.settings.countryPresets} icon={<Globe size={16} />}>
          <Field label={t.settings.countryPresets}>
            <select
              value={settings.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition-all hover:border-slate-300 focus:outline-none focus:ring-2 ${rtl ? 'text-right' : ''}`}
              style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
            >
              <option value="">{t.settings.selectCountry}</option>
              {Object.entries(countries).map(([key, country]) => (
                <option key={key} value={key}>
                  {country.name}
                </option>
              ))}
            </select>
          </Field>

          <div className={twoCol}>
            <Field label={t.settings.currency}>
              <TextInput
                value={settings.currency}
                onChange={(value) => updateSettings({ currency: value })}
                placeholder="USD"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.currencySymbol}>
              <TextInput
                value={settings.currencySymbol}
                onChange={(value) => updateSettings({ currencySymbol: value })}
                placeholder="$"
                rtl={rtl}
              />
            </Field>
          </div>

          <Field label={t.settings.electricityPrice}>
            <NumberInput
              value={settings.defaultElectricityPrice}
              onChange={(value) => updateSettings({ defaultElectricityPrice: value })}
              min={0}
              step={0.01}
              prefix={settings.currencySymbol}
              suffix="/kWh"
              rtl={rtl}
            />
          </Field>
        </Section>

        <Section title={t.settings.solarAssumptions} icon={<Sun size={16} />}>
          <div className={twoCol}>
            <Field label={t.settings.systemLifetime}>
              <NumberInput
                value={settings.systemLifetime}
                onChange={(value) => updateSettings({ systemLifetime: value })}
                min={5}
                max={50}
                suffix={t.common.years}
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.panelDegradation}>
              <NumberInput
                value={settings.panelDegradation}
                onChange={(value) => updateSettings({ panelDegradation: value })}
                min={0}
                max={5}
                step={0.1}
                suffix="% / yr"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.systemLosses}>
              <NumberInput
                value={settings.systemLosses}
                onChange={(value) => updateSettings({ systemLosses: value })}
                min={0}
                max={50}
                suffix="%"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.specificYield}>
              <NumberInput
                value={settings.specificYield}
                onChange={(value) => updateSettings({ specificYield: value })}
                min={100}
                step={50}
                suffix="kWh/kWp/yr"
                rtl={rtl}
              />
            </Field>
          </div>
        </Section>

        <Section title={t.settings.financialAssumptions} icon={<TrendingUp size={16} />}>
          <div className={twoCol}>
            <Field label={t.settings.electricityInflation}>
              <NumberInput
                value={settings.electricityInflation}
                onChange={(value) => updateSettings({ electricityInflation: value })}
                min={0}
                max={30}
                step={0.5}
                suffix="% / yr"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.discountRate}>
              <NumberInput
                value={settings.discountRate}
                onChange={(value) => updateSettings({ discountRate: value })}
                min={0}
                max={30}
                step={0.5}
                suffix="%"
                rtl={rtl}
              />
            </Field>
            <Field label={t.settings.defaultCostPerKw}>
              <NumberInput
                value={settings.defaultCostPerKW}
                onChange={(value) => updateSettings({ defaultCostPerKW: value })}
                min={0}
                step={50}
                prefix={settings.currencySymbol}
                suffix="/kW"
                rtl={rtl}
              />
            </Field>
          </div>
        </Section>

        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-sm font-semibold text-slate-700">{t.settings.portabilityTitle}</h2>
          <p className="mb-5 text-xs text-slate-500">{t.settings.portabilityDescription}</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => exportSettings(settings)}
              className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
            >
              <Download size={15} />
              {t.settings.exportSettings}
            </button>
            <button
              onClick={() => importInputRef.current?.click()}
              className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
            >
              <Upload size={15} />
              {t.settings.importSettings}
            </button>
            <button
              onClick={() => {
                if (window.confirm(t.settings.confirmReset)) resetToDefaults();
              }}
              className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
            >
              <RotateCcw size={15} />
              {t.settings.resetDefaults}
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
          </div>
          {importError && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              <AlertCircle size={14} />
              {importError}
            </div>
          )}
        </div>

        <div className="flex justify-end pb-4">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90"
            style={{ backgroundColor: 'var(--color-brand-primary)' }}
          >
            {saved ? <Check size={15} /> : <Save size={15} />}
            {saved ? t.settings.settingsSaved : t.settings.saveSettings}
          </button>
        </div>
      </div>
    </div>
  );
};
