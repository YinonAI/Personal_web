'use client';

import {useTranslations} from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import {Link} from '@/i18n/routing';
import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Menu, X} from 'lucide-react';

export default function Navbar() {
  const t = useTranslations('Navigation');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {href: '/#portfolio', label: t('portfolio')},
    {href: '/#services', label: t('services')},
    {href: '/#tech', label: t('tech')},
    {href: '/#ai-lab', label: t('ai_lab')},
    {href: '/#contact', label: t('contact')},
  ];

  return (
    <>
      <motion.nav
        initial={{y: -100}}
        animate={{y: 0}}
        transition={{duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94]}}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-2xl border-b border-violet-100/50 shadow-lg shadow-violet-100/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 group-hover:scale-105 transition-all duration-300">
              Y
            </div>
            <span className="text-lg font-bold tracking-tight text-[#1a1a2e]">
              Yinon<span className="text-gradient-vivid">.AI</span>
            </span>
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-[#555580] hover:text-violet-600 rounded-xl hover:bg-violet-50/50 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-[#555580] hover:text-violet-600 hover:bg-violet-50 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.3}}
            className="fixed top-16 left-0 right-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-violet-100/50 p-6 md:hidden shadow-xl shadow-violet-100/10"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-base font-medium text-[#555580] hover:text-violet-600 rounded-xl hover:bg-violet-50/50 transition-all duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
