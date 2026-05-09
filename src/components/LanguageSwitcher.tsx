import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const currentLang = (i18n.language || 'en').split('-')[0];
    const newLang = currentLang === 'hi' ? 'en' : 'hi';
    i18n.changeLanguage(newLang);
  };

  const currentLangDisplay = (i18n.language || 'en').split('-')[0] === 'hi' ? 'HI' : 'EN';

  return (
    <button 
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
      aria-label="Toggle Language"
    >
      <Globe className="w-4 h-4 text-brand-500" />
      <span className="font-semibold">{currentLangDisplay}</span>
    </button>
  );
}
