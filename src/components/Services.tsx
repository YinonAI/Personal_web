'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {BotMessageSquare, LineChart, Workflow, Zap, ArrowUpRight} from 'lucide-react';

export default function Services() {
  const t = useTranslations('Services');

  const services = [
    {
      id: 1,
      title: t('workflow_title'),
      desc: t('workflow_desc'),
      impact: t('workflow_impact'),
      icon: Workflow,
      gradient: "from-emerald-500/20 to-cyan-500/20",
      iconColor: "text-emerald-400",
      glowColor: "group-hover:shadow-emerald-500/10",
      borderHover: "group-hover:border-emerald-500/20",
    },
    {
      id: 2,
      title: t('ai_title'),
      desc: t('ai_desc'),
      impact: t('ai_impact'),
      icon: BotMessageSquare,
      gradient: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
      glowColor: "group-hover:shadow-purple-500/10",
      borderHover: "group-hover:border-purple-500/20",
    },
    {
      id: 3,
      title: t('data_title'),
      desc: t('data_desc'),
      impact: t('data_impact'),
      icon: LineChart,
      gradient: "from-blue-500/20 to-indigo-500/20",
      iconColor: "text-blue-400",
      glowColor: "group-hover:shadow-blue-500/10",
      borderHover: "group-hover:border-blue-500/20",
    }
  ];

  return (
    <section id="services" className="py-28 relative z-10">
      {/* Background Glow */}
      <div className="glow-orb w-[500px] h-[500px] bg-purple-600 top-0 -right-40" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: "-100px"}}
          transition={{duration: 0.6}}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-white tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-[#6b6f85] font-medium max-w-lg mx-auto">End-to-end solutions that transform operations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{opacity: 0, y: 40}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: "-80px"}}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 20,
                  delay: index * 0.12
                }}
                className={`group glass-panel rounded-3xl p-8 flex flex-col cursor-default transition-all duration-500 ${item.glowColor} ${item.borderHover} hover:shadow-2xl hover:-translate-y-1.5`}
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={26} className={item.iconColor} />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] text-amber-400 rounded-full text-xs font-bold">
                    <Zap size={11} />
                    <span>{item.impact}</span>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                <p className="text-[#a0a3b5] leading-relaxed font-medium text-sm flex-1">
                  {item.desc}
                </p>

                {/* Bottom Link */}
                <div className="mt-6 pt-6 border-t border-white/[0.04] flex items-center gap-2 text-sm font-medium text-[#6b6f85] group-hover:text-white transition-colors">
                  <span>Learn more</span>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
