'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Database, Code2, BarChart3, Workflow, Brain, Server, Cpu, Layers} from 'lucide-react';

const techItems = [
  {name: 'Python', icon: Code2, color: 'text-yellow-400', glow: 'group-hover:shadow-yellow-500/10'},
  {name: 'SQL', icon: Database, color: 'text-blue-400', glow: 'group-hover:shadow-blue-500/10'},
  {name: 'Power BI', icon: BarChart3, color: 'text-amber-400', glow: 'group-hover:shadow-amber-500/10'},
  {name: 'Make.com', icon: Workflow, color: 'text-purple-400', glow: 'group-hover:shadow-purple-500/10'},
  {name: 'OpenAI', icon: Brain, color: 'text-emerald-400', glow: 'group-hover:shadow-emerald-500/10'},
  {name: 'Next.js', icon: Layers, color: 'text-white', glow: 'group-hover:shadow-white/10'},
];

export default function TechStack() {
  const t = useTranslations('TechStack');

  return (
    <section id="tech" className="py-28 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-white tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
                  delay: index * 0.08
                }}
                whileHover={{y: -4, scale: 1.02}}
                className={`group glass-panel rounded-2xl p-6 flex flex-col items-center gap-4 cursor-default transition-all duration-500 ${item.glow} hover:shadow-2xl hover:border-white/[0.12]`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:bg-white/[0.08] transition-all duration-300 border border-white/[0.04]">
                  <Icon size={24} className={`${item.color} transition-transform duration-300 group-hover:scale-110`} />
                </div>
                <h3 className="font-semibold text-white/70 text-sm group-hover:text-white transition-colors">{item.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
