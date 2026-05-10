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
      className="relative flex items-center p-1 w-16 h-8 rounded-full bg-violet-100/60 border border-violet-200/50 overflow-hidden hover:bg-violet-100 transition-all duration-300"
      aria-label="Toggle language"
    >
      <div className="flex w-full justify-between px-2 text-[10px] font-bold text-violet-400 z-0">
        <span>EN</span>
        <span>עב</span>
      </div>
      <motion.div
        layout
        className="absolute w-7 h-6 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full shadow-lg shadow-violet-500/20 flex items-center justify-center text-[10px] font-bold text-white z-10"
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
