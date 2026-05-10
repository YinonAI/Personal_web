import {useTranslations} from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';
import {Link} from '@/i18n/routing';

export default function Navbar() {
  const t = useTranslations('Navigation');

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-x-0 border-t-0 bg-slate-50/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-blue-500">AI</span> Portfolio
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/about" className="hover:text-blue-400 transition-colors">{t('about')}</Link>
          <Link href="/#services" className="hover:text-blue-400 transition-colors">{t('services')}</Link>
          <Link href="/#tech" className="hover:text-blue-400 transition-colors">{t('tech')}</Link>
          <Link href="/#portfolio" className="hover:text-blue-400 transition-colors">{t('portfolio')}</Link>
          <Link href="/#ai-lab" className="hover:text-blue-400 transition-colors">{t('ai_lab')}</Link>
          <Link href="/#contact" className="hover:text-blue-400 transition-colors">{t('contact')}</Link>
        </div>

        <LanguageSwitcher />
      </div>
    </nav>
  );
}
