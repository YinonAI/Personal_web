import {setRequestLocale} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TechStack from '@/components/TechStack';
import Portfolio from '@/components/Portfolio';
import AILab from '@/components/AILab';
import LiveWidget from '@/components/LiveWidget';
import Contact from '@/components/Contact';

type Props = {
  params: Promise<{locale: string}>;
};

export default async function IndexPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen relative overflow-hidden">
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <TechStack />
      <div className="bg-slate-50 relative z-10 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <AILab />
          <div className="lg:mt-24">
            <LiveWidget />
          </div>
        </div>
      </div>
      <Contact />
    </main>
  );
}
