// ─── Company Settings Page ────────────────────────────────────────────────────

import React, { useRef, useState } from 'react';
import {
  Building2, Palette, Globe, Sun, TrendingUp,
  Upload, Download, Save, Check, AlertCircle, RotateCcw,
} from 'lucide-react';
import countriesData from '../data/countries.json';
import { exportSettings, importSettings } from '../utils/storage';
import type { UseSettingsReturn } from '../hooks/useSettings';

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

// ── Section wrapper ───────────────────────────────────────────────────────────
const Section: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, icon, children }) => (
  <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
    <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/50">
      <span className="text-slate-500">{icon}</span>
      <h2 className="text-sm font-semibold text-slate-700">{title}</h2>
    </div>
    <div className="p-6 space-y-5">{children}</div>
  </div>
);

// ── Form field helpers ────────────────────────────────────────────────────────
const Field: React.FC<{
  label: string;
  children: React.ReactNode;
  hint?: string;
  half?: boolean;
}> = ({ label, children, hint, half }) => (
  <div className={half ? 'w-full' : ''}>
    <label className="block text-xs font-medium text-slate-500 mb-1.5">{label}</label>
    {children}
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
  </div>
);

const TextInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ value, onChange, placeholder, type = 'text' }) => (
  <input
    type={type}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:border-transparent hover:border-slate-300 transition-all"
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
}> = ({ value, onChange, min, max, step = 1, suffix, prefix }) => (
  <div className="relative flex items-center">
    {prefix && (
      <span className="absolute left-3 text-slate-500 text-sm pointer-events-none">{prefix}</span>
    )}
    <input
      type="number"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => {
        const v = parseFloat(e.target.value);
        if (!isNaN(v)) onChange(v);
      }}
      className={`w-full border border-slate-200 rounded-lg py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:border-transparent hover:border-slate-300 transition-all ${prefix ? 'pl-8' : 'pl-3'} ${suffix ? 'pr-14' : 'pr-3'}`}
      style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
    />
    {suffix && (
      <span className="absolute right-3 text-slate-400 text-xs pointer-events-none font-medium">{suffix}</span>
    )}
  </div>
);

// ── Main Settings page ────────────────────────────────────────────────────────
export const Settings: React.FC<SettingsProps> = ({ settingsHook }) => {
  const { settings, updateSettings, saveAndPersist, resetToDefaults } = settingsHook;
  const [saved, setSaved] = useState(false);
  const [importError, setImportError] = useState('');
  const logoInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    saveAndPersist();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      updateSettings({ logoBase64: ev.target?.result as string });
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
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Import failed');
    }
    e.target.value = '';
  };

  const twoCol = 'grid grid-cols-1 sm:grid-cols-2 gap-4';

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Company Settings</h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure defaults, branding, and regional parameters.
          </p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg hover:opacity-90 transition-all shadow-sm"
          style={{ backgroundColor: 'var(--color-brand-primary)' }}
        >
          {saved ? <Check size={15} /> : <Save size={15} />}
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <div className="space-y-5">
        {/* ── Company Profile ──────────────────────────────────────────────── */}
        <Section title="Company Profile" icon={<Building2 size={16} />}>
          <div className={twoCol}>
            <Field label="Company Name">
              <TextInput
                value={settings.companyName}
                onChange={(v) => updateSettings({ companyName: v })}
                placeholder="Solar Pro"
              />
            </Field>

            {/* Logo upload */}
            <Field label="Company Logo" hint="PNG or JPG, displayed in sidebar & PDF reports">
              <div className="flex items-center gap-3">
                {settings.logoBase64 ? (
                  <img
                    src={settings.logoBase64}
                    alt="Logo preview"
                    className="w-12 h-12 rounded-lg object-contain border border-slate-200 bg-white p-1"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center bg-slate-50">
                    <Upload size={18} className="text-slate-400" />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => logoInputRef.current?.click()}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                  >
                    {settings.logoBase64 ? 'Change Logo' : 'Upload Logo'}
                  </button>
                  {settings.logoBase64 && (
                    <button
                      onClick={() => updateSettings({ logoBase64: '' })}
                      className="text-xs text-red-500 hover:text-red-600 font-medium"
                    >
                      Remove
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

          <Field label="Address">
            <TextInput
              value={settings.address}
              onChange={(v) => updateSettings({ address: v })}
              placeholder="123 Solar Street, Sunnyville"
            />
          </Field>

          <div className={twoCol}>
            <Field label="Email">
              <TextInput
                value={settings.email}
                onChange={(v) => updateSettings({ email: v })}
                placeholder="info@company.com"
                type="email"
              />
            </Field>
            <Field label="Phone">
              <TextInput
                value={settings.phone}
                onChange={(v) => updateSettings({ phone: v })}
                placeholder="+1 (555) 000-1234"
              />
            </Field>
          </div>

          <Field label="Website">
            <TextInput
              value={settings.website}
              onChange={(v) => updateSettings({ website: v })}
              placeholder="https://company.com"
              type="url"
            />
          </Field>
        </Section>

        {/* ── Branding ─────────────────────────────────────────────────────── */}
        <Section title="Branding" icon={<Palette size={16} />}>
          <div className={twoCol}>
            <Field label="Primary Brand Color" hint="Used for accents, buttons, chart lines">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) => updateSettings({ primaryColor: e.target.value })}
                  className="w-12 h-10 rounded-lg border border-slate-200 cursor-pointer p-1 bg-white"
                />
                <TextInput
                  value={settings.primaryColor}
                  onChange={(v) => updateSettings({ primaryColor: v })}
                  placeholder="#f59e0b"
                />
              </div>
            </Field>
            <Field label="Secondary Color" hint="Used for highlights and secondary elements">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) => updateSettings({ secondaryColor: e.target.value })}
                  className="w-12 h-10 rounded-lg border border-slate-200 cursor-pointer p-1 bg-white"
                />
                <TextInput
                  value={settings.secondaryColor}
                  onChange={(v) => updateSettings({ secondaryColor: v })}
                  placeholder="#0ea5e9"
                />
              </div>
            </Field>
          </div>

          {/* Live branding preview */}
          <div className="rounded-lg overflow-hidden border border-slate-200">
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{ backgroundColor: settings.primaryColor }}
            >
              <span className="text-white font-semibold text-sm">
                {settings.companyName || 'Solar Pro'}
              </span>
              <span
                className="text-xs font-medium px-2 py-1 rounded-full"
                style={{ backgroundColor: settings.secondaryColor, color: 'white' }}
              >
                Preview
              </span>
            </div>
            <div className="bg-white px-4 py-3 text-xs text-slate-500">
              Brand color preview — this is how your sidebar and reports will look.
            </div>
          </div>

          <Field label="PDF Report Footer Text">
            <TextInput
              value={settings.footerText}
              onChange={(v) => updateSettings({ footerText: v })}
              placeholder="Powered by Solar Pro — Clean Energy Solutions"
            />
          </Field>
        </Section>

        {/* ── Country Configuration ─────────────────────────────────────────── */}
        <Section title="Country & Currency" icon={<Globe size={16} />}>
          <Field label="Country Preset" hint="Loads default electricity prices and solar yields for the selected country">
            <select
              value={settings.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 hover:border-slate-300 transition-all cursor-pointer"
              style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
            >
              <option value="">— Select country —</option>
              {Object.entries(countries).map(([key, c]) => (
                <option key={key} value={key}>{c.name}</option>
              ))}
            </select>
          </Field>

          <div className={twoCol}>
            <Field label="Currency Code">
              <TextInput
                value={settings.currency}
                onChange={(v) => updateSettings({ currency: v })}
                placeholder="USD"
              />
            </Field>
            <Field label="Currency Symbol">
              <TextInput
                value={settings.currencySymbol}
                onChange={(v) => updateSettings({ currencySymbol: v })}
                placeholder="$"
              />
            </Field>
          </div>

          <Field label="Default Electricity Price" hint="Pre-filled in the calculator for new quotes">
            <NumberInput
              value={settings.defaultElectricityPrice}
              onChange={(v) => updateSettings({ defaultElectricityPrice: v })}
              min={0}
              step={0.01}
              prefix={settings.currencySymbol}
              suffix="/kWh"
            />
          </Field>
        </Section>

        {/* ── Solar Assumptions ─────────────────────────────────────────────── */}
        <Section title="Solar Assumptions" icon={<Sun size={16} />}>
          <div className={twoCol}>
            <Field label="System Lifetime">
              <NumberInput
                value={settings.systemLifetime}
                onChange={(v) => updateSettings({ systemLifetime: v })}
                min={5}
                max={50}
                suffix="years"
              />
            </Field>
            <Field label="Panel Degradation">
              <NumberInput
                value={settings.panelDegradation}
                onChange={(v) => updateSettings({ panelDegradation: v })}
                min={0}
                max={5}
                step={0.1}
                suffix="% / yr"
              />
            </Field>
            <Field label="System Losses" hint="Including wiring, inverter, soiling (informational)">
              <NumberInput
                value={settings.systemLosses}
                onChange={(v) => updateSettings({ systemLosses: v })}
                min={0}
                max={50}
                suffix="%"
              />
            </Field>
            <Field label="Specific Yield" hint="kWh generated per kWp per year for your region">
              <NumberInput
                value={settings.specificYield}
                onChange={(v) => updateSettings({ specificYield: v })}
                min={100}
                step={50}
                suffix="kWh/kWp/yr"
              />
            </Field>
          </div>
        </Section>

        {/* ── Financial Assumptions ─────────────────────────────────────────── */}
        <Section title="Financial Assumptions" icon={<TrendingUp size={16} />}>
          <div className={twoCol}>
            <Field label="Electricity Price Inflation">
              <NumberInput
                value={settings.electricityInflation}
                onChange={(v) => updateSettings({ electricityInflation: v })}
                min={0}
                max={30}
                step={0.5}
                suffix="% / yr"
              />
            </Field>
            <Field label="Discount Rate" hint="For net present value calculations">
              <NumberInput
                value={settings.discountRate}
                onChange={(v) => updateSettings({ discountRate: v })}
                min={0}
                max={30}
                step={0.5}
                suffix="%"
              />
            </Field>
            <Field label="Default Cost per kW" hint="Used to auto-calculate system cost in calculator">
              <NumberInput
                value={settings.defaultCostPerKW}
                onChange={(v) => updateSettings({ defaultCostPerKW: v })}
                min={0}
                step={50}
                prefix={settings.currencySymbol}
                suffix="/kW"
              />
            </Field>
          </div>
        </Section>

        {/* ── Import / Export ───────────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-sm font-semibold text-slate-700 mb-1">Settings Portability</h2>
          <p className="text-xs text-slate-500 mb-5">
            Export your configuration to move it between devices, or import a previously saved file.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => exportSettings(settings)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <Download size={15} />
              Export settings.json
            </button>
            <button
              onClick={() => importInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <Upload size={15} />
              Import settings.json
            </button>
            <button
              onClick={() => {
                if (confirm('Reset all settings to factory defaults?')) resetToDefaults();
              }}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
            >
              <RotateCcw size={15} />
              Reset to defaults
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
            <div className="mt-3 flex items-center gap-2 text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">
              <AlertCircle size={14} />
              {importError}
            </div>
          )}
        </div>

        {/* Sticky save button (bottom) */}
        <div className="flex justify-end pb-4">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-lg hover:opacity-90 transition-all shadow-md"
            style={{ backgroundColor: 'var(--color-brand-primary)' }}
          >
            {saved ? <Check size={15} /> : <Save size={15} />}
            {saved ? 'All changes saved!' : 'Save All Settings'}
          </button>
        </div>
      </div>
    </div>
  );
};
