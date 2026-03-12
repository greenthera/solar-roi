import React from 'react';
import {
  BarChart3,
  Building2,
  Code,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  Settings,
  Shield,
  Sun,
  Wifi,
  Zap,
} from 'lucide-react';
import { useTranslation } from '../i18n';

export const About: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    { icon: <Zap size={22} />, content: t.about.features.roi },
    { icon: <FileText size={22} />, content: t.about.features.pdf },
    { icon: <Settings size={22} />, content: t.about.features.defaults },
    { icon: <Globe size={22} />, content: t.about.features.countries },
    { icon: <Wifi size={22} />, content: t.about.features.offline },
    { icon: <Shield size={22} />, content: t.about.features.privacy },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <div
        className="relative mb-8 overflow-hidden rounded-2xl p-8 text-white"
        style={{ background: 'linear-gradient(135deg, var(--color-brand-primary) 0%, var(--color-brand-secondary) 100%)' }}
      >
        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Sun size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{t.about.heroTitle}</h1>
              <p className="text-sm text-white/80">{t.about.heroVersion}</p>
            </div>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-white/90">
            {t.about.heroDescription}
          </p>
        </div>
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -right-4 h-56 w-56 rounded-full bg-white/5" />
      </div>

      <div className="mb-8 rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Sun size={16} className="text-slate-500" />
            {t.about.aboutAppTitle}
          </h2>
        </div>
        <div className="space-y-4 p-6 text-sm leading-relaxed text-slate-600">
          {t.about.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-4 text-lg font-bold text-slate-800">{t.about.featuresTitle}</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon, content }) => (
            <div
              key={content.title}
              className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: 'var(--color-brand-primary)20' }}
              >
                <span style={{ color: 'var(--color-brand-primary)' }}>{icon}</span>
              </div>
              <h3 className="mb-1 text-sm font-semibold text-slate-800">{content.title}</h3>
              <p className="text-xs leading-relaxed text-slate-500">{content.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Code size={16} className="text-slate-500" />
            {t.about.methodologyTitle}
          </h2>
        </div>
        <div className="divide-y divide-slate-50">
          {t.about.formulas.map((formula) => (
            <div key={formula.name} className="px-6 py-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {formula.name}
              </p>
              <p className="mb-1.5 rounded-lg bg-slate-50 px-3 py-2 font-mono text-sm text-slate-800">
                {formula.formula}
              </p>
              <p className="text-xs text-slate-400">{formula.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
          <h2 className="text-sm font-semibold text-slate-700">{t.about.quickStartTitle}</h2>
        </div>
        <div className="p-6">
          <ol className="space-y-4">
            {t.about.steps.map((item, index) => (
              <li key={item.title} className="flex gap-4">
                <span
                  className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--color-brand-primary)' }}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Lock size={16} className="text-slate-500" />
            {t.about.privacyTitle}
          </h2>
        </div>
        <div className="space-y-5 p-6">
          <div className="flex gap-4">
            <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50">
              <Shield size={18} className="text-emerald-600" />
            </div>
            <div>
              <p className="mb-1 text-sm font-semibold text-slate-800">{t.about.privacyStorage.title}</p>
              <p className="text-sm leading-relaxed text-slate-500">{t.about.privacyStorage.desc}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50">
              <BarChart3 size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="mb-1 text-sm font-semibold text-slate-800">{t.about.privacyAnalytics.title}</p>
              <p className="text-sm leading-relaxed text-slate-500">{t.about.privacyAnalytics.desc}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-50">
              <Shield size={18} className="text-slate-500" />
            </div>
            <div>
              <p className="mb-1 text-sm font-semibold text-slate-800">{t.about.privacyNoAccounts.title}</p>
              <p className="text-sm leading-relaxed text-slate-500">{t.about.privacyNoAccounts.desc}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-xl bg-slate-900 p-8 text-white">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
            <Building2 size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold">{t.about.developerTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-400">{t.about.developerSubtitle}</p>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <p>{t.about.developerDesc1}</p>
          <p>{t.about.developerDesc2}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-3">
            <a
              href="https://shivantra.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <ExternalLink size={13} />
              Shivantra
            </a>
            <a
              href="mailto:contact@shivantra.com"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20"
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
