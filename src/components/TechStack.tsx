'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Database, Code2, BarChart3, Workflow, Brain, Layers} from 'lucide-react';

const techItems = [
  {name: 'Python', icon: Code2, color: 'text-yellow-600', bg: 'bg-yellow-100', shadow: 'hover:shadow-orange'},
  {name: 'SQL', icon: Database, color: 'text-blue-600', bg: 'bg-blue-100', shadow: 'hover:shadow-blue'},
  {name: 'Power BI', icon: BarChart3, color: 'text-amber-600', bg: 'bg-amber-100', shadow: 'hover:shadow-orange'},
  {name: 'Make.com', icon: Workflow, color: 'text-purple-600', bg: 'bg-purple-100', shadow: 'hover:shadow-violet'},
  {name: 'OpenAI', icon: Brain, color: 'text-emerald-600', bg: 'bg-emerald-100', shadow: 'hover:shadow-emerald'},
  {name: 'Next.js', icon: Layers, color: 'text-[#1a1a2e]', bg: 'bg-slate-100', shadow: 'hover:shadow-violet'},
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
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-[#1a1a2e] tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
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
                whileHover={{y: -6, scale: 1.03}}
                className={`group glass-card rounded-2xl p-6 flex flex-col items-center gap-4 cursor-default transition-all duration-500 ${item.shadow}`}
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                  <Icon size={26} className={`${item.color}`} />
                </div>
                <h3 className="font-semibold text-[#555580] text-sm group-hover:text-[#1a1a2e] transition-colors">{item.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
