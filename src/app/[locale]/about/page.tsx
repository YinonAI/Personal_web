import {setRequestLocale, getTranslations} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import {Settings, Target, Award, Rocket} from 'lucide-react';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function AboutPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('About');

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50 pt-24">
      <div className="aurora-bg opacity-50" />
      
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full glass-panel text-sm font-semibold text-blue-700 shadow-sm border border-blue-100">
            {t('title')}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
            {t('subtitle')}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </div>

        <div className="glass-panel p-10 md:p-14 rounded-3xl relative overflow-hidden mb-12">
          <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none text-slate-900 rtl:-left-20 rtl:right-auto">
            <Settings size={300} className="animate-[spin_40s_linear_infinite]" />
          </div>

          <div className="relative z-10">
            <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
              {t('content')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center hover-glow cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-blue-100/50 flex items-center justify-center mb-4 text-blue-600">
              <Target size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Engineering Logic</h3>
          </div>
          <div className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center hover-glow cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-purple-100/50 flex items-center justify-center mb-4 text-purple-600">
              <Award size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Certified AI Expert</h3>
          </div>
          <div className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center hover-glow cursor-default">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100/50 flex items-center justify-center mb-4 text-emerald-600">
              <Rocket size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">BlueTech Scale</h3>
          </div>
        </div>
      </div>

      <Contact />
    </main>
  );
}
