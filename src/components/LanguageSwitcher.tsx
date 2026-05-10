'use client';

import {useLocale} from 'next-intl';
import {useRouter, usePathname} from '@/i18n/routing';
import {useTransition} from 'react';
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
      className="relative flex items-center p-1 w-[60px] h-7 rounded-full bg-stone-200/50 border border-stone-300 overflow-hidden hover:bg-stone-200 transition-colors"
      aria-label="Toggle language"
    >
      <div className="flex w-full justify-between px-1.5 text-[10px] font-bold text-stone-500 z-0">
        <span>EN</span>
        <span>עב</span>
      </div>
      <motion.div
        layout
        className="absolute w-6 h-5 bg-white border border-stone-300 shadow-sm rounded-full flex items-center justify-center text-[9px] font-bold text-text-primary z-10"
        animate={{
          left: locale === 'en' ? '3px' : 'calc(100% - 27px)',
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        {locale === 'en' ? 'EN' : 'עב'}
      </motion.div>
    </button>
  );
}
