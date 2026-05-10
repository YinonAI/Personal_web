'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Database, Code2, BarChart3, Workflow} from 'lucide-react';

const techItems = [
  {name: 'SQL', icon: Database, color: 'text-blue-500'},
  {name: 'Python', icon: Code2, color: 'text-yellow-500'},
  {name: 'Power BI', icon: BarChart3, color: 'text-amber-500'},
  {name: 'Make.com', icon: Workflow, color: 'text-purple-500'},
];

export default function TechStack() {
  const t = useTranslations('TechStack');

  return (
    <section id="tech" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">{t('title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {techItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{opacity: 0, scale: 0.8}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: index * 0.1
                }}
                className="glass-panel hover-glow px-6 py-4 rounded-2xl flex items-center gap-4 group cursor-default"
              >
                <div className="p-3 rounded-xl bg-slate-50 group-hover:bg-white transition-colors border border-slate-100 shadow-sm">
                  <Icon size={24} className={item.color} />
                </div>
                <h3 className="font-semibold text-slate-800 text-lg">{item.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
