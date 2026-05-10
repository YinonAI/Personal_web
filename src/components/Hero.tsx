'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {ArrowRight, BarChart2} from 'lucide-react';

export default function Hero() {
  const t = useTranslations('Hero');
  const words = t('headline').split(' ');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-bg-primary dot-bg">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: "easeOut"}}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-evergreen-50 border border-evergreen-100 text-xs font-semibold text-evergreen-900 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-evergreen-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-evergreen-600"></span>
            </span>
            Enterprise AI Solutions
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] text-text-primary" style={{fontFamily: 'var(--font-outfit)'}}>
            {words.map((word, i) => (
              <span
                key={i}
                className={i >= 3 ? "text-evergreen-900" : ""}
              >
                {word}{' '}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p
            dir="auto"
            className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {t('sub_headline')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#portfolio"
              className="flex items-center gap-2 bg-evergreen-900 text-white px-8 py-3.5 rounded-lg font-medium shadow-soft hover:bg-evergreen-800 transition-colors"
            >
              {t('cta_projects')}
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-white text-text-primary px-8 py-3.5 rounded-lg font-medium border border-stone-200 shadow-sm hover:bg-stone-50 transition-colors"
            >
              <BarChart2 size={18} className="text-evergreen-900" />
              {t('cta_cv')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
