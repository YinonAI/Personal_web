'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {BotMessageSquare, LineChart, Workflow, Zap} from 'lucide-react';

export default function Services() {
  const t = useTranslations('Services');

  const services = [
    {
      id: 1,
      title: t('workflow_title'),
      desc: t('workflow_desc'),
      impact: t('workflow_impact'),
      icon: Workflow,
      color: "text-emerald-600",
      bg: "bg-emerald-100/50"
    },
    {
      id: 2,
      title: t('ai_title'),
      desc: t('ai_desc'),
      impact: t('ai_impact'),
      icon: BotMessageSquare,
      color: "text-purple-600",
      bg: "bg-purple-100/50"
    },
    {
      id: 3,
      title: t('data_title'),
      desc: t('data_desc'),
      impact: t('data_impact'),
      icon: LineChart,
      color: "text-blue-600",
      bg: "bg-blue-100/50"
    }
  ];

  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">{t('title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{opacity: 0, y: 50}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: "-100px"}}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: index * 0.15
                }}
                className="glass-panel hover-glow p-8 rounded-3xl flex flex-col group cursor-default"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className={item.color} />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-xs font-bold shadow-sm">
                    <Zap size={12} className="text-amber-500" />
                    <span>{item.impact}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
