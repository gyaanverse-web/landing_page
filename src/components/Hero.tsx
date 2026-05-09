import { motion } from "motion/react";
import { ArrowRight, Sparkles, BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative pt-32 pb-12 md:pt-48 md:pb-16 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex px-3 py-1 bg-brand-50 text-brand-700 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-6"
        >
          {t('hero.badge')}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-[80px] font-bold leading-[0.9] tracking-tighter text-zinc-950 mb-8"
        >
          {t('hero.headline_pt1')} <span className="text-brand-600 italic font-serif">{t('hero.headline_pt2')}</span> {t('hero.headline_pt3')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t('hero.description')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="flex items-center gap-2 h-14 px-8 rounded-full bg-zinc-950 text-white font-medium hover:bg-zinc-800 transition-colors w-full sm:w-auto justify-center">
            {t('hero.start_trial')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 h-14 px-8 rounded-full bg-white border border-zinc-200 text-zinc-950 font-medium hover:bg-zinc-50 transition-colors w-full sm:w-auto justify-center">
            <BookOpen className="w-4 h-4" />
            {t('hero.book_demo')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
