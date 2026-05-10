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
    },
    {
      id: 2,
      title: t('ai_title'),
      desc: t('ai_desc'),
      impact: t('ai_impact'),
      icon: BotMessageSquare,
    },
    {
      id: 3,
      title: t('data_title'),
      desc: t('data_desc'),
      impact: t('data_impact'),
      icon: LineChart,
    }
  ];

  return (
    <section id="services" className="py-24 bg-bg-primary dot-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-text-primary tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-4" />
          <p className="text-text-secondary font-medium max-w-lg mx-auto">End-to-end solutions that transform operations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: index * 0.1}}
                className="premium-card p-8 flex flex-col group cursor-default"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-12 h-12 rounded-lg bg-evergreen-50 border border-evergreen-100 flex items-center justify-center group-hover:bg-evergreen-900 group-hover:text-white text-evergreen-900 transition-colors">
                    <Icon size={24} />
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-stone-100 text-text-secondary rounded text-xs font-bold">
                    <Zap size={10} className="text-sand-500" />
                    {item.impact}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed text-sm">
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
