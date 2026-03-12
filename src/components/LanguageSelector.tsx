import React from 'react';
import { ChevronDown, Languages } from 'lucide-react';
import { useTranslation } from '../i18n';
import { languageFlags, languageOrder, translations } from '../i18n/translations';

export const LanguageSelector: React.FC = () => {
  const { lang, setLang } = useTranslation();

  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Language</span>
      <Languages
        size={16}
        className="absolute left-3 text-slate-400 pointer-events-none"
      />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as typeof lang)}
        className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-9 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-300"
      >
        {languageOrder.map((code) => (
          <option key={code} value={code}>
            {languageFlags[code]} {translations[code].nativeName}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="absolute right-3 text-slate-400 pointer-events-none"
      />
    </label>
  );
};
