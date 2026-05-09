import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <nav className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-md z-50 border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a href="#" className="text-2xl font-black tracking-tighter uppercase text-zinc-900">Gyaanverse<span className="text-brand-600">.</span></a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase text-zinc-500">
          <a href="#features" className="hover:text-zinc-950 transition-colors">{t('nav.features')}</a>
          <a href="#ai" className="hover:text-zinc-950 transition-colors">{t('nav.ai_analysis')}</a>
          <a href="#pricing" className="hover:text-zinc-950 transition-colors">{t('nav.pricing')}</a>
          <a href="#testimonials" className="hover:text-zinc-950 transition-colors">{t('nav.customers')}</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a href="#" className="text-sm font-semibold tracking-wide uppercase text-zinc-950 hover:text-zinc-700 transition-colors">{t('nav.login')}</a>
          <button className="px-5 py-2 rounded-full bg-zinc-950 text-white text-sm font-semibold tracking-wide uppercase hover:bg-brand-600 transition-colors">
            {t('nav.get_started')}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 -mr-2 text-zinc-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-zinc-100 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4 text-base font-medium text-zinc-600">
              <a href="#features" onClick={() => setIsOpen(false)} className="block py-2">{t('nav.features')}</a>
              <a href="#ai" onClick={() => setIsOpen(false)} className="block py-2">{t('nav.ai_analysis')}</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="block py-2">{t('nav.pricing')}</a>
              <hr className="border-zinc-100 my-2" />
              <div className="flex flex-col gap-3">
                <div className="flex justify-center mb-2"><LanguageSwitcher /></div>
                <a href="#" className="flex items-center justify-center h-12 rounded-xl bg-zinc-50 text-zinc-950 border border-zinc-200">{t('nav.login')}</a>
                <a href="#" className="flex items-center justify-center h-12 rounded-xl bg-blend-darken bg-zinc-950 text-white">{t('nav.get_started')}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
