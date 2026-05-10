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
      gradient: "from-emerald-500 to-teal-500",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      shadowClass: "hover:shadow-emerald",
      borderHover: "hover:border-emerald-200",
    },
    {
      id: 2,
      title: t('ai_title'),
      desc: t('ai_desc'),
      impact: t('ai_impact'),
      icon: BotMessageSquare,
      gradient: "from-violet-500 to-purple-500",
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      shadowClass: "hover:shadow-violet",
      borderHover: "hover:border-violet-200",
    },
    {
      id: 3,
      title: t('data_title'),
      desc: t('data_desc'),
      impact: t('data_impact'),
      icon: LineChart,
      gradient: "from-blue-500 to-indigo-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      shadowClass: "hover:shadow-blue",
      borderHover: "hover:border-blue-200",
    }
  ];

  return (
    <section id="services" className="py-28 relative z-10">
      <div className="blob w-[400px] h-[400px] bg-pink-300 top-10 -left-40" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: "-100px"}}
          transition={{duration: 0.6}}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-[#1a1a2e] tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-[#8888aa] font-medium max-w-lg mx-auto">End-to-end solutions that transform operations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                className={`group glass-card hover-lift rounded-3xl p-8 flex flex-col cursor-default transition-all duration-500 ${item.shadowClass} ${item.borderHover}`}
              >
                {/* Icon & Impact */}
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-14 h-14 rounded-2xl ${item.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={26} className={item.iconColor} />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-100 text-amber-600 rounded-full text-xs font-bold">
                    <Zap size={11} />
                    <span>{item.impact}</span>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-4 tracking-tight relative z-10">{item.title}</h3>
                <p className="text-[#555580] leading-relaxed font-medium text-sm flex-1 relative z-10">
                  {item.desc}
                </p>

                {/* Bottom */}
                <div className="mt-6 pt-6 border-t border-violet-100/30 flex items-center gap-2 text-sm font-medium text-[#8888aa] group-hover:text-violet-600 transition-colors relative z-10">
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
