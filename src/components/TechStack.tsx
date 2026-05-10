'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Database, Code2, BarChart3, Workflow, Brain, Layers} from 'lucide-react';

const techItems = [
  {name: 'Python', icon: Code2},
  {name: 'SQL', icon: Database},
  {name: 'Power BI', icon: BarChart3},
  {name: 'Make.com', icon: Workflow},
  {name: 'OpenAI', icon: Brain},
  {name: 'Next.js', icon: Layers},
];

export default function TechStack() {
  const t = useTranslations('TechStack');

  return (
    <section id="tech" className="py-20 bg-white border-t border-stone-200">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2" style={{fontFamily: 'var(--font-outfit)'}}>
              {t('title')}
            </h2>
            <div className="w-8 h-1 rounded-full bg-evergreen-900" />
          </div>
          <p className="text-sm font-medium text-text-secondary md:max-w-xs text-center md:text-start md:rtl:text-end">
            Enterprise-grade technologies powering our scalable automation solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{opacity: 0, scale: 0.95}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{delay: index * 0.05}}
                className="group p-5 border border-stone-200 bg-stone-50 rounded-xl flex flex-col items-center gap-3 hover:bg-white hover:border-evergreen-900/30 hover:shadow-soft transition-all"
              >
                <div className="text-stone-400 group-hover:text-evergreen-900 transition-colors">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-text-secondary text-xs uppercase tracking-wider group-hover:text-evergreen-900 transition-colors">
                  {item.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
