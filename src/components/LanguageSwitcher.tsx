'use client';

import {useLocale} from 'next-intl';
import {useRouter, usePathname} from '@/i18n/routing';
import {useState, useTransition} from 'react';
import {motion} from 'framer-motion';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'he' : 'en';
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  };

  return (
    <button
      onClick={toggleLocale}
      disabled={isPending}
      dir="ltr"
      className="relative flex items-center p-1 w-16 h-8 rounded-full bg-slate-200 shadow-inner overflow-hidden hover:bg-slate-300 transition-colors"
      aria-label="Toggle language"
    >
      <div className="flex w-full justify-between px-2 text-[10px] font-bold text-slate-500 z-0">
        <span>EN</span>
        <span>עב</span>
      </div>
      <motion.div
        layout
        className="absolute w-7 h-6 bg-white rounded-full shadow-sm flex items-center justify-center text-[10px] font-bold text-blue-600 z-10"
        animate={{
          left: locale === 'en' ? '4px' : 'calc(100% - 32px)',
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {locale === 'en' ? 'EN' : 'עב'}
      </motion.div>
    </button>
  );
}
