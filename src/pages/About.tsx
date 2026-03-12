// ─── About Page ───────────────────────────────────────────────────────────────

import React from 'react';
import {
  Sun, Zap, FileText, Settings, Globe, Wifi, Shield, Code,
  Building2, Lock, BarChart3, ExternalLink,
} from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Zap size={22} />,
    title: 'Instant ROI Analysis',
    description:
      'Calculate payback period, lifetime savings, net profit, and CO₂ reduction in real time as you type.',
  },
  {
    icon: <FileText size={22} />,
    title: 'Branded PDF Reports',
    description:
      'Generate professional solar proposal PDFs with your company logo, colours, and contact details — entirely in the browser.',
  },
  {
    icon: <Settings size={22} />,
    title: 'Company Defaults',
    description:
      'Save your typical system costs, regional electricity prices, and panel assumptions so every new quote starts pre-filled.',
  },
  {
    icon: <Globe size={22} />,
    title: 'Country Presets',
    description:
      'One-click presets for 15+ countries load the correct currency, specific yield, and electricity inflation rate.',
  },
  {
    icon: <Wifi size={22} />,
    title: 'Works Offline',
    description:
      'Installable as a Progressive Web App (PWA), the calculator works fully offline — ideal for on-site sales meetings.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Your Data, Your Device',
    description:
      'All company settings and inputs are saved only in your browser. No account required, no data ever leaves your device.',
  },
];

const formulas = [
  {
    name: 'Annual Generation',
    formula: 'System Size (kWp) × Specific Yield (kWh/kWp/yr)',
    note: 'Degradation factor applied each year',
  },
  {
    name: 'Annual Savings',
    formula: 'Self-consumed kWh × Electricity Price + Exported kWh × Export Tariff',
    note: 'Electricity inflation compounded annually',
  },
  {
    name: 'Simple Payback',
    formula: 'System Cost ÷ Year-1 Annual Savings',
    note: 'Conservative — does not include inflation benefit',
  },
  {
    name: 'Total Savings',
    formula: 'Sum of all yearly savings over system lifetime',
    note: 'Accounts for panel degradation and price inflation',
  },
  {
    name: 'CO₂ Reduction',
    formula: 'Total Generation (kWh) × 0.5 kg CO₂/kWh ÷ 1000',
    note: 'Expressed in tonnes; grid emission factor is a global average',
  },
];

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-8 mb-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--color-brand-primary) 0%, var(--color-brand-secondary) 100%)' }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Sun size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Solar ROI Calculator</h1>
              <p className="text-white/80 text-sm">Professional Solar Proposal Tool — v1.0</p>
            </div>
          </div>
          <p className="text-white/90 text-sm leading-relaxed max-w-2xl">
            A professional, browser-based financial analysis tool built for solar installation companies.
            Help your customers understand the real return on their solar investment — generate accurate
            projections, branded PDF proposals, and share results instantly, all without leaving your browser.
          </p>
        </div>
        <div className="absolute -top-8 -right-8 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -bottom-12 -right-4 w-56 h-56 bg-white/5 rounded-full" />
      </div>

      {/* ── About the Application ──────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-8">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Sun size={16} className="text-slate-500" />
            About the Application
          </h2>
        </div>
        <div className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            The <strong className="text-slate-800">Solar ROI Calculator</strong> is a purpose-built tool
            for solar installation and consultancy businesses. It allows your sales team to produce
            accurate, data-driven financial analyses during customer meetings — with no internet
            connection, no login, and no waiting.
          </p>
          <p>
            Enter a customer's system size, installation cost, local electricity tariff, and regional
            solar yield, and the calculator instantly computes the payback period, annual savings,
            lifetime return on investment, and estimated CO₂ reduction. Every result is backed by
            compound financial modelling that accounts for panel degradation and electricity price
            inflation year on year.
          </p>
          <p>
            When you're ready to close a deal, export a polished PDF proposal in one click — complete
            with your company logo, brand colours, contact details, a savings chart, and a year-by-year
            financial breakdown. Settings are saved locally in your browser so your defaults are always
            ready for the next customer.
          </p>
        </div>
      </div>

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: 'var(--color-brand-primary)20' }}
              >
                <span style={{ color: 'var(--color-brand-primary)' }}>{f.icon}</span>
              </div>
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Calculation Methodology ────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-8">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Code size={16} className="text-slate-500" />
            Calculation Methodology
          </h2>
        </div>
        <div className="divide-y divide-slate-50">
          {formulas.map((f) => (
            <div key={f.name} className="px-6 py-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                {f.name}
              </p>
              <p className="text-sm font-mono text-slate-800 bg-slate-50 px-3 py-2 rounded-lg mb-1.5">
                {f.formula}
              </p>
              <p className="text-xs text-slate-400">{f.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick Start Guide ──────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-8">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-semibold text-slate-700">Quick Start Guide</h2>
        </div>
        <div className="p-6">
          <ol className="space-y-4">
            {[
              {
                step: '1',
                title: 'Configure your company',
                desc: 'Go to Company Settings and enter your logo, contact details, brand colours, and country defaults. Hit Save.',
              },
              {
                step: '2',
                title: 'Open the calculator',
                desc: 'Your saved defaults will auto-populate the form. Adjust system size and cost for the specific customer.',
              },
              {
                step: '3',
                title: 'Review the analysis',
                desc: 'See payback period, annual savings, total ROI, and the cumulative savings chart update in real time.',
              },
              {
                step: '4',
                title: 'Export the PDF',
                desc: 'Click "Export PDF" to download a branded proposal with all results and the savings chart included.',
              },
              {
                step: '5',
                title: 'Share the link',
                desc: 'Click "Share" to copy a link with the calculator inputs encoded — send it to the customer to review.',
              },
            ].map((item) => (
              <li key={item.step} className="flex gap-4">
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: 'var(--color-brand-primary)' }}
                >
                  {item.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Privacy Policy ─────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm mb-8">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Lock size={16} className="text-slate-500" />
            Privacy Policy
          </h2>
        </div>
        <div className="p-6 space-y-5">

          {/* Data storage */}
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Shield size={18} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 mb-1">Your data stays on your device</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                All information you enter — company name, logo, contact details, brand colours, and
                calculator inputs — is stored exclusively in your browser's local storage. This data
                never leaves your device and is never transmitted to any external server or third party.
                Clearing your browser data will permanently remove your saved settings.
              </p>
            </div>
          </div>

          {/* Analytics */}
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <BarChart3 size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 mb-1">Google Analytics</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                This application uses <strong className="text-slate-700">Google Analytics</strong> to
                collect anonymous usage statistics — such as page views and feature interactions.
                This helps us understand how the tool is used so we can continue to improve it.
                No personally identifiable information is collected. Analytics data is processed
                by Google in accordance with their{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors"
                  style={{ color: 'var(--color-brand-primary)' }}
                >
                  Privacy Policy
                </a>.
              </p>
            </div>
          </div>

          {/* No accounts */}
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Shield size={18} className="text-slate-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 mb-1">No accounts, no login</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                There are no user accounts, passwords, or cloud synchronisation. The application
                requires no registration and collects no personal data beyond the anonymous
                analytics described above.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ── About Shivantra ────────────────────────────────────────────────── */}
      <div className="bg-slate-900 rounded-xl p-8 text-white mb-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <Building2 size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold">About the Developer</h2>
            <p className="text-xs text-slate-400 mt-0.5">Shivantra</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>
            Shivantra Solutions Private Limited is a software consultancy and development organisation,
            delivering customised software development and integrations of existing systems. Our passion
            for technology drives us to continuously learn and grow, staying ahead of the curve in an
            ever-changing digital landscape. With over a decade of experience, we know the technique
            when it comes to building things.
          </p>
          <p>
            Whether you're a small startup or a large corporation, we have the expertise and resources
            to deliver results. From simple websites to complex applications, we have the skills and
            experience to bring your ideas to life.
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <a
              href="https://shivantra.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
            >
              <ExternalLink size={13} />
              Shivantra
            </a>
            <a
              href="mailto:contact@shivantra.com"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
            >
              contact@shivantra.com
            </a>
          </div>
          <p className="text-xs text-slate-500">
            © 2023 - {new Date().getFullYear()} Shivantra Solutions Private Limited
          </p>
        </div>
      </div>

    </div>
  );
};
