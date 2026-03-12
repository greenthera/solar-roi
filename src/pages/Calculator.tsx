// ─── ROI Calculator Page ──────────────────────────────────────────────────────

import React, { useState, useCallback, useRef } from 'react';
import {
  Sun,
  Zap,
  TrendingUp,
  DollarSign,
  Clock,
  Leaf,
  Download,
  Share2,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import { SavingsChart } from '../components/SavingsChart';
import { useCalculator } from '../hooks/useCalculator';
import { generatePDF } from '../utils/pdfGenerator';
import type { CompanySettings } from '../utils/storage';
import { formatCurrency } from '../utils/roiCalculator';

interface CalculatorProps {
  settings: CompanySettings;
}

// ── Input field component ─────────────────────────────────────────────────────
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
}

const InputField: React.FC<InputFieldProps> = ({
  label, value, onChange, min, max, step = 1, suffix, prefix, tooltip,
}) => {
  const [showTip, setShowTip] = useState(false);
  return (
    <div className="group">
      <label className="flex items-center gap-1 text-xs font-medium text-slate-500 mb-1.5">
        {label}
        {tooltip && (
          <span className="relative">
            <Info
              size={12}
              className="text-slate-400 cursor-help"
              onMouseEnter={() => setShowTip(true)}
              onMouseLeave={() => setShowTip(false)}
            />
            {showTip && (
              <span className="absolute bottom-full left-0 mb-1 w-52 bg-slate-800 text-white text-xs p-2 rounded-lg z-50 shadow-lg leading-relaxed">
                {tooltip}
              </span>
            )}
          </span>
        )}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-slate-500 text-sm font-medium pointer-events-none">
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
            const v = parseFloat(e.target.value);
            if (!isNaN(v)) onChange(v);
          }}
          className={`
            w-full border border-slate-200 rounded-lg py-2.5 text-sm text-slate-800
            bg-white focus:outline-none focus:ring-2 focus:border-transparent
            transition-all hover:border-slate-300
            ${prefix ? 'pl-8 pr-3' : 'pl-3 pr-3'}
            ${suffix ? 'pr-16' : ''}
          `}
          style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
        />
        {suffix && (
          <span className="absolute right-3 text-slate-400 text-xs pointer-events-none font-medium">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

// ── Stat card component ───────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  accent: string;
  large?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, icon, accent, large }) => (
  <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-3">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: accent + '18' }}
      >
        <span style={{ color: accent }}>{icon}</span>
      </div>
    </div>
    <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
    <p
      className={`font-bold text-slate-800 leading-none ${large ? 'text-2xl' : 'text-xl'}`}
    >
      {value}
    </p>
    {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
  </div>
);

// ── Main Calculator component ─────────────────────────────────────────────────
export const Calculator: React.FC<CalculatorProps> = ({ settings }) => {
  const { inputs, results, setInput, resetInputs, shareURL } = useCalculator(settings);
  const [chartDataURL, setChartDataURL] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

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
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const paybackDisplay =
    results && results.paybackPeriod < 100
      ? `${results.paybackPeriod.toFixed(1)} yrs`
      : '—';

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Solar ROI Calculator</h1>
        <p className="text-sm text-slate-500 mt-1">
          Enter system parameters below to generate a full financial analysis.
        </p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* ── LEFT PANEL: Inputs ──────────────────────────────────────────── */}
        <div className="xl:w-96 flex-shrink-0 space-y-5">
          {/* Customer info (optional) */}
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <span
                className="w-5 h-5 rounded flex items-center justify-center text-white text-xs"
                style={{ backgroundColor: 'var(--color-brand-primary)' }}
              >1</span>
              Customer (optional)
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">
                  Customer Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Smith"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:border-transparent hover:border-slate-300 transition-all"
                  style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">
                  Customer Address
                </label>
                <input
                  type="text"
                  placeholder="e.g. 45 Main St, Springfield"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:border-transparent hover:border-slate-300 transition-all"
                  style={{ '--tw-ring-color': 'var(--color-brand-primary)' } as React.CSSProperties}
                />
              </div>
            </div>
          </div>

          {/* System parameters */}
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <span
                className="w-5 h-5 rounded flex items-center justify-center text-white text-xs"
                style={{ backgroundColor: 'var(--color-brand-primary)' }}
              >2</span>
              System Parameters
            </h2>
            <div className="space-y-4">
              <InputField
                label="System Size"
                value={inputs.systemSize}
                onChange={(v) => {
                  setInput('systemSize', v);
                  setInput('systemCost', v * settings.defaultCostPerKW);
                }}
                min={0.5}
                step={0.5}
                suffix="kWp"
                tooltip="Total installed solar panel capacity in kilowatt-peak."
              />
              <InputField
                label="Installation Cost"
                value={inputs.systemCost}
                onChange={(v) => setInput('systemCost', v)}
                min={0}
                step={100}
                prefix={sym}
                tooltip="Total cost to install the solar system, including hardware and labour."
              />
              <InputField
                label="Cost per kW"
                value={Math.round(inputs.systemCost / (inputs.systemSize || 1))}
                onChange={(v) => setInput('systemCost', v * inputs.systemSize)}
                min={0}
                step={50}
                prefix={sym}
                suffix="/kW"
                tooltip="Automatically updated when you change system size or total cost."
              />
              <InputField
                label="Electricity Price"
                value={inputs.electricityPrice}
                onChange={(v) => setInput('electricityPrice', v)}
                min={0}
                step={0.01}
                prefix={sym}
                suffix="/kWh"
                tooltip="Current retail electricity price from the grid."
              />
              <InputField
                label="Export Tariff"
                value={inputs.exportTariff}
                onChange={(v) => setInput('exportTariff', v)}
                min={0}
                step={0.01}
                prefix={sym}
                suffix="/kWh"
                tooltip="Payment received per kWh exported to the grid (net metering)."
              />
              <InputField
                label="Self-Consumption"
                value={inputs.selfConsumption}
                onChange={(v) => setInput('selfConsumption', Math.min(100, Math.max(0, v)))}
                min={0}
                max={100}
                step={5}
                suffix="%"
                tooltip="Percentage of generated solar power consumed on-site vs exported."
              />
            </div>
          </div>

          {/* Advanced assumptions (collapsible) */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <button
              className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={() => setShowAdvanced((v) => !v)}
            >
              <span className="flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded flex items-center justify-center text-white text-xs"
                  style={{ backgroundColor: 'var(--color-brand-secondary)' }}
                >3</span>
                Advanced Assumptions
              </span>
              {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {showAdvanced && (
              <div className="px-5 pb-5 space-y-4 border-t border-slate-100">
                <div className="pt-4">
                  <InputField
                    label="Specific Yield"
                    value={inputs.specificYield}
                    onChange={(v) => setInput('specificYield', v)}
                    min={100}
                    step={50}
                    suffix="kWh/kWp/yr"
                    tooltip="Expected annual energy generation per kWp installed. Varies by location and climate."
                  />
                </div>
                <InputField
                  label="Panel Degradation"
                  value={inputs.degradationRate}
                  onChange={(v) => setInput('degradationRate', v)}
                  min={0}
                  max={5}
                  step={0.1}
                  suffix="% / yr"
                  tooltip="Annual reduction in panel output due to aging. Typically 0.3%–0.7%."
                />
                <InputField
                  label="Electricity Inflation"
                  value={inputs.electricityInflation}
                  onChange={(v) => setInput('electricityInflation', v)}
                  min={0}
                  max={30}
                  step={0.5}
                  suffix="% / yr"
                  tooltip="Expected annual increase in grid electricity prices."
                />
                <InputField
                  label="System Lifetime"
                  value={inputs.systemLifetime}
                  onChange={(v) => setInput('systemLifetime', v)}
                  min={5}
                  max={50}
                  step={1}
                  suffix="years"
                  tooltip="Expected operational lifetime of the solar system."
                />
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => resetInputs(settings)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <RefreshCw size={15} />
              Reset
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Share2 size={15} />
              {copied ? 'Copied!' : 'Share'}
            </button>
            <button
              onClick={handleExportPDF}
              disabled={!results || pdfLoading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              style={{ backgroundColor: 'var(--color-brand-primary)' }}
            >
              <Download size={15} />
              {pdfLoading ? 'Generating…' : 'Export PDF'}
            </button>
          </div>
        </div>

        {/* ── RIGHT PANEL: Results ─────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 space-y-5">
          {results ? (
            <>
              {/* Key metric cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <StatCard
                  label="Annual Generation"
                  value={`${Math.round(results.annualGeneration).toLocaleString()} kWh`}
                  sub="Year 1 output"
                  icon={<Sun size={20} />}
                  accent={settings.primaryColor || '#f59e0b'}
                  large
                />
                <StatCard
                  label="Annual Savings"
                  value={formatCurrency(results.annualSavings, sym)}
                  sub="Year 1 savings"
                  icon={<Zap size={20} />}
                  accent={settings.secondaryColor || '#0ea5e9'}
                  large
                />
                <StatCard
                  label="Payback Period"
                  value={paybackDisplay}
                  sub="Simple payback"
                  icon={<Clock size={20} />}
                  accent="#8b5cf6"
                />
                <StatCard
                  label="Total Savings"
                  value={formatCurrency(results.totalSavings, sym)}
                  sub={`Over ${inputs.systemLifetime} years`}
                  icon={<TrendingUp size={20} />}
                  accent={settings.primaryColor || '#f59e0b'}
                />
                <StatCard
                  label="Net Profit"
                  value={formatCurrency(results.netProfit, sym)}
                  sub="After system cost"
                  icon={<DollarSign size={20} />}
                  accent={results.netProfit >= 0 ? '#22c55e' : '#ef4444'}
                />
                <StatCard
                  label="ROI"
                  value={`${results.roi.toFixed(0)}%`}
                  sub="Return on investment"
                  icon={<TrendingUp size={20} />}
                  accent={results.roi >= 0 ? '#22c55e' : '#ef4444'}
                />
              </div>

              {/* CO2 reduction banner */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf size={22} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    {results.co2Reduction.toFixed(1)} tonnes CO₂ avoided
                  </p>
                  <p className="text-xs text-emerald-600 mt-0.5">
                    Over {inputs.systemLifetime} years — equivalent to planting ~{Math.round(results.co2Reduction * 45)} trees
                  </p>
                </div>
              </div>

              {/* Savings chart */}
              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-slate-700">
                    Cumulative Savings Over System Lifetime
                  </h2>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-slate-400 border-dashed inline-block" />
                      Break-even
                    </span>
                  </div>
                </div>
                <SavingsChart
                  yearlyData={results.yearlyData}
                  systemCost={inputs.systemCost}
                  currencySymbol={sym}
                  primaryColor={settings.primaryColor || '#f59e0b'}
                  secondaryColor={settings.secondaryColor || '#0ea5e9'}
                  onChartReady={handleChartReady}
                />
              </div>

              {/* Year-by-year table */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100">
                  <h2 className="text-sm font-semibold text-slate-700">Year-by-Year Breakdown</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr
                        className="text-xs font-semibold text-white"
                        style={{ backgroundColor: 'var(--color-brand-primary)' }}
                      >
                        <th className="px-4 py-3 text-left">Year</th>
                        <th className="px-4 py-3 text-right">Generation (kWh)</th>
                        <th className="px-4 py-3 text-right">Savings ({sym})</th>
                        <th className="px-4 py-3 text-right">Net Position ({sym})</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.yearlyData.map((row, i) => (
                        <tr
                          key={row.year}
                          className={`border-b border-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-slate-50 transition-colors`}
                        >
                          <td className="px-4 py-2.5 font-medium text-slate-700">{row.year}</td>
                          <td className="px-4 py-2.5 text-right text-slate-600">
                            {Math.round(row.generation).toLocaleString()}
                          </td>
                          <td className="px-4 py-2.5 text-right text-slate-600">
                            {Math.round(row.savings).toLocaleString()}
                          </td>
                          <td
                            className={`px-4 py-2.5 text-right font-semibold ${row.cumulativeSavings >= 0 ? 'text-emerald-600' : 'text-red-500'}`}
                          >
                            {row.cumulativeSavings >= 0 ? '+' : ''}
                            {Math.round(row.cumulativeSavings).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            // Empty state
            <div className="flex flex-col items-center justify-center h-80 bg-white rounded-xl border border-slate-100 shadow-sm">
              <Sun size={48} className="text-slate-200 mb-4" />
              <p className="text-slate-400 text-sm">
                Enter system parameters to see the analysis
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
