import React, { useCallback, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  DollarSign,
  Download,
  Info,
  Leaf,
  RefreshCw,
  Share2,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { SavingsChart } from '../components/SavingsChart';
import { useCalculator } from '../hooks/useCalculator';
import { useTranslation } from '../i18n';
import { generatePDF } from '../utils/pdfGenerator';
import { formatCurrency, formatNumber } from '../utils/formatters';
import type { CompanySettings } from '../utils/storage';

interface CalculatorProps {
  settings: CompanySettings;
}

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  prefix?: string;
  tooltip?: string;
  rtl: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  prefix,
  tooltip,
  rtl,
}) => {
  const [showTip, setShowTip] = useState(false);

  return (
    <div className="group">
      <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
        {label}
        {tooltip && (
          <span className="relative">
            <Info
              size={12}
              className="cursor-help text-slate-400"
              onMouseEnter={() => setShowTip(true)}
              onMouseLeave={() => setShowTip(false)}
            />
            {showTip && (
              <span className={`absolute bottom-full mb-1 w-52 rounded-lg bg-slate-800 p-2 text-xs leading-relaxed text-white shadow-lg ${rtl ? 'right-0' : 'left-0'}`}>
                {tooltip}
              </span>
            )}
          </span>
        )}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className={`pointer-events-none absolute text-sm font-medium text-slate-500 ${rtl ? 'right-3' : 'left-3'}`}>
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
          className={`
            w-full rounded-lg border border-slate-200 bg-white py-2.5 text-sm text-slate-800
            transition-all hover:border-slate-300 focus:border-transparent focus:outline-none focus:ring-2
            ${prefix ? rtl ? 'pr-8 pl-3' : 'pl-8 pr-3' : 'px-3'}
            ${suffix ? rtl ? 'pl-16' : 'pr-16' : ''}
            ${rtl ? 'text-right' : ''}
          `}
          style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
        />
        {suffix && (
          <span className={`pointer-events-none absolute text-xs font-medium text-slate-400 ${rtl ? 'left-3' : 'right-3'}`}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  accent: string;
  large?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, icon, accent, large }) => (
  <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
    <div className="mb-3 flex items-start justify-between">
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${accent}18` }}
      >
        <span style={{ color: accent }}>{icon}</span>
      </div>
    </div>
    <p className="mb-1 text-xs font-medium text-slate-500">{label}</p>
    <p className={`leading-none text-slate-800 ${large ? 'text-2xl font-bold' : 'text-xl font-bold'}`}>
      {value}
    </p>
    {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
  </div>
);

export const Calculator: React.FC<CalculatorProps> = ({ settings }) => {
  const { inputs, results, setInput, resetInputs, shareURL } = useCalculator(settings);
  const { t } = useTranslation();
  const [chartDataURL, setChartDataURL] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const rtl = t.dir === 'rtl';
  const sym = settings.currencySymbol || '$';

  const handleChartReady = useCallback((dataURL: string) => {
    setChartDataURL(dataURL);
  }, []);

  const handleExportPDF = async () => {
    if (!results) return;
    setPdfLoading(true);
    try {
      await generatePDF({
        inputs,
        results,
        settings,
        translations: t,
        chartImageDataURL: chartDataURL,
        customerName,
        customerAddress,
      });
    } finally {
      setPdfLoading(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(shareURL).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  const paybackDisplay =
    results && results.paybackPeriod < 100
      ? `${formatNumber(results.paybackPeriod, t.locale, 1)} ${t.calc.yr}`
      : t.calc.notAvailable;

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">{t.calc.title}</h1>
        <p className="mt-1 text-sm text-slate-500">{t.calc.subtitle}</p>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row">
        <div className="space-y-5 xl:w-96 xl:flex-shrink-0">
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span
                className="flex h-5 w-5 items-center justify-center rounded text-xs text-white"
                style={{ backgroundColor: 'var(--color-brand-primary)' }}
              >
                1
              </span>
              {t.calc.customerInfo} ({t.common.optional})
            </h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  {t.calc.customerName}
                </label>
                <input
                  type="text"
                  placeholder={t.calc.customerNamePlaceholder}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className={`w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 transition-all hover:border-slate-300 focus:border-transparent focus:outline-none focus:ring-2 ${rtl ? 'text-right' : ''}`}
                  style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  {t.calc.customerAddress}
                </label>
                <input
                  type="text"
                  placeholder={t.calc.customerAddressPlaceholder}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className={`w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 transition-all hover:border-slate-300 focus:border-transparent focus:outline-none focus:ring-2 ${rtl ? 'text-right' : ''}`}
                  style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span
                className="flex h-5 w-5 items-center justify-center rounded text-xs text-white"
                style={{ backgroundColor: 'var(--color-brand-primary)' }}
              >
                2
              </span>
              {t.calc.systemParams}
            </h2>
            <div className="space-y-4">
              <InputField
                label={t.calc.systemSize}
                value={inputs.systemSize}
                onChange={(value) => {
                  setInput('systemSize', value);
                  setInput('systemCost', value * settings.defaultCostPerKW);
                }}
                min={0.5}
                step={0.5}
                suffix="kWp"
                tooltip={t.calc.tooltipSystemSize}
                rtl={rtl}
              />
              <InputField
                label={t.calc.systemCost}
                value={inputs.systemCost}
                onChange={(value) => setInput('systemCost', value)}
                min={0}
                step={100}
                prefix={sym}
                tooltip={t.calc.tooltipSystemCost}
                rtl={rtl}
              />
              <InputField
                label={t.calc.costPerKw}
                value={Math.round(inputs.systemCost / (inputs.systemSize || 1))}
                onChange={(value) => setInput('systemCost', value * inputs.systemSize)}
                min={0}
                step={50}
                prefix={sym}
                suffix="/kW"
                tooltip={t.calc.tooltipCostPerKw}
                rtl={rtl}
              />
              <InputField
                label={t.calc.electricityPrice}
                value={inputs.electricityPrice}
                onChange={(value) => setInput('electricityPrice', value)}
                min={0}
                step={0.01}
                prefix={sym}
                suffix="/kWh"
                tooltip={t.calc.tooltipElectricityPrice}
                rtl={rtl}
              />
              <InputField
                label={t.calc.exportTariff}
                value={inputs.exportTariff}
                onChange={(value) => setInput('exportTariff', value)}
                min={0}
                step={0.01}
                prefix={sym}
                suffix="/kWh"
                tooltip={t.calc.tooltipExportTariff}
                rtl={rtl}
              />
              <InputField
                label={t.calc.selfConsumption}
                value={inputs.selfConsumption}
                onChange={(value) => setInput('selfConsumption', Math.min(100, Math.max(0, value)))}
                min={0}
                max={100}
                step={5}
                suffix="%"
                tooltip={t.calc.tooltipSelfConsumption}
                rtl={rtl}
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
            <button
              className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              onClick={() => setShowAdvanced((value) => !value)}
            >
              <span className="flex items-center gap-2">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded text-xs text-white"
                  style={{ backgroundColor: 'var(--color-brand-secondary)' }}
                >
                  3
                </span>
                {t.calc.advancedSettings}
              </span>
              {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {showAdvanced && (
              <div className="space-y-4 border-t border-slate-100 px-5 pb-5">
                <div className="pt-4">
                  <InputField
                    label={t.calc.specificYield}
                    value={inputs.specificYield}
                    onChange={(value) => setInput('specificYield', value)}
                    min={100}
                    step={50}
                    suffix="kWh/kWp/yr"
                    tooltip={t.calc.tooltipSpecificYield}
                    rtl={rtl}
                  />
                </div>
                <InputField
                  label={t.calc.panelDegradation}
                  value={inputs.degradationRate}
                  onChange={(value) => setInput('degradationRate', value)}
                  min={0}
                  max={5}
                  step={0.1}
                  suffix="% / yr"
                  tooltip={t.calc.tooltipDegradation}
                  rtl={rtl}
                />
                <InputField
                  label={t.calc.electricityInflation}
                  value={inputs.electricityInflation}
                  onChange={(value) => setInput('electricityInflation', value)}
                  min={0}
                  max={30}
                  step={0.5}
                  suffix="% / yr"
                  tooltip={t.calc.tooltipInflation}
                  rtl={rtl}
                />
                <InputField
                  label={t.calc.systemLifetime}
                  value={inputs.systemLifetime}
                  onChange={(value) => setInput('systemLifetime', value)}
                  min={5}
                  max={50}
                  step={1}
                  suffix={t.common.years}
                  tooltip={t.calc.tooltipLifetime}
                  rtl={rtl}
                />
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => resetInputs(settings)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              <RefreshCw size={15} />
              {t.calc.resetInputs}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              <Share2 size={15} />
              {copied ? t.calc.linkCopied : t.calc.shareLink}
            </button>
            <button
              onClick={handleExportPDF}
              disabled={!results || pdfLoading}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-brand-primary)' }}
            >
              <Download size={15} />
              {pdfLoading ? t.calc.generatingPdf : t.calc.exportPDF}
            </button>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-5">
          {results ? (
            <>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <StatCard
                  label={t.calc.annualGeneration}
                  value={`${formatNumber(results.annualGeneration, t.locale)} kWh`}
                  sub={t.calc.year1Output}
                  icon={<Sun size={20} />}
                  accent={settings.primaryColor || '#f59e0b'}
                  large
                />
                <StatCard
                  label={t.calc.annualSavings}
                  value={formatCurrency(results.annualSavings, sym, t.locale)}
                  sub={t.calc.year1Savings}
                  icon={<Zap size={20} />}
                  accent={settings.secondaryColor || '#0ea5e9'}
                  large
                />
                <StatCard
                  label={t.calc.paybackPeriod}
                  value={paybackDisplay}
                  sub={t.calc.simplePayback}
                  icon={<Clock size={20} />}
                  accent="#8b5cf6"
                />
                <StatCard
                  label={t.calc.totalSavings}
                  value={formatCurrency(results.totalSavings, sym, t.locale)}
                  sub={t.calc.overYears.replace('{years}', String(inputs.systemLifetime))}
                  icon={<TrendingUp size={20} />}
                  accent={settings.primaryColor || '#f59e0b'}
                />
                <StatCard
                  label={t.calc.netProfit}
                  value={formatCurrency(results.netProfit, sym, t.locale)}
                  sub={t.calc.afterSystemCost}
                  icon={<DollarSign size={20} />}
                  accent={results.netProfit >= 0 ? '#22c55e' : '#ef4444'}
                />
                <StatCard
                  label={t.calc.roiPercent}
                  value={`${formatNumber(results.roi, t.locale, 0)}%`}
                  sub={t.calc.returnOnInvestment}
                  icon={<TrendingUp size={20} />}
                  accent={results.roi >= 0 ? '#22c55e' : '#ef4444'}
                />
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                  <Leaf size={22} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    {t.calc.co2Reduction}: {formatNumber(results.co2Reduction, t.locale, 1)} {t.common.tonnes}
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-600">
                    {t.calc.co2Trees
                      .replace('{years}', String(inputs.systemLifetime))
                      .replace('{trees}', formatNumber(Math.round(results.co2Reduction * 45), t.locale))}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-slate-700">{t.calc.cumulativeSavings}</h2>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="inline-block h-0.5 w-3 border-dashed bg-slate-400" />
                      {t.calc.breakEven}
                    </span>
                  </div>
                </div>
                <SavingsChart
                  yearlyData={results.yearlyData}
                  systemCost={inputs.systemCost}
                  currencySymbol={sym}
                  primaryColor={settings.primaryColor || '#f59e0b'}
                  secondaryColor={settings.secondaryColor || '#0ea5e9'}
                  locale={t.locale}
                  translations={t}
                  onChartReady={handleChartReady}
                />
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-4">
                  <h2 className="text-sm font-semibold text-slate-700">{t.calc.yearlyBreakdown}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs font-semibold text-white" style={{ backgroundColor: 'var(--color-brand-primary)' }}>
                        <th className={`px-4 py-3 ${rtl ? 'text-right' : 'text-left'}`}>{t.calc.yearCol}</th>
                        <th className="px-4 py-3 text-right">{t.calc.generationCol}</th>
                        <th className="px-4 py-3 text-right">{t.calc.savingsCol.replace('{symbol}', sym)}</th>
                        <th className="px-4 py-3 text-right">{t.calc.netCol.replace('{symbol}', sym)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.yearlyData.map((row, index) => (
                        <tr
                          key={row.year}
                          className={`border-b border-slate-50 transition-colors hover:bg-slate-50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                        >
                          <td className={`px-4 py-2.5 font-medium text-slate-700 ${rtl ? 'text-right' : ''}`}>{row.year}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600">{formatNumber(row.generation, t.locale)}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600">{formatNumber(row.savings, t.locale)}</td>
                          <td className={`px-4 py-2.5 text-right font-semibold ${row.cumulativeSavings >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {row.cumulativeSavings >= 0 ? '+' : ''}
                            {formatNumber(row.cumulativeSavings, t.locale)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-slate-100 bg-white p-5 text-sm text-slate-500 shadow-sm">
              {t.common.loading}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
