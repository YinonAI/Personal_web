'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {ArrowUpRight, TrendingUp} from 'lucide-react';

const projects = [
  {
    id: 'retail-dashboard',
    title: 'Retail Performance Dashboard',
    problem: 'Management lacked real-time visibility into sales metrics and inventory bottlenecks.',
    solution: 'Built an interactive Power BI dashboard directly linked to the live SQL database.',
    impact: '+15% Efficiency',
    tags: ['Power BI', 'SQL', 'Data Modeling'],
    overlayLabel: 'Business Intelligence',
    gradient: 'from-blue-600/20 via-indigo-600/10 to-transparent',
    accentColor: 'text-blue-400',
    borderAccent: 'hover:border-blue-500/20',
  },
  {
    id: 'ecommerce-ai',
    title: 'E-commerce AI Concierge',
    problem: 'High volume of repetitive support tickets overwhelming the human sales team.',
    solution: 'Deployed a custom LLM-powered sales agent trained on the product catalog.',
    impact: '45% Automated',
    tags: ['OpenAI', 'Python', 'LLM Agent'],
    overlayLabel: 'AI Implementation',
    gradient: 'from-purple-600/20 via-pink-600/10 to-transparent',
    accentColor: 'text-purple-400',
    borderAccent: 'hover:border-purple-500/20',
  },
  {
    id: 'fulfillment-pipeline',
    title: 'Automated Fulfillment Pipeline',
    problem: 'Manual data entry between CRM and shipping software caused 24h delays.',
    solution: 'Architected an end-to-end Make.com automation flow.',
    impact: '20h/week Saved',
    tags: ['Make.com', 'API', 'Automation'],
    overlayLabel: 'Smart Automation',
    gradient: 'from-emerald-600/20 via-cyan-600/10 to-transparent',
    accentColor: 'text-emerald-400',
    borderAccent: 'hover:border-emerald-500/20',
  }
];

export default function Portfolio() {
  const t = useTranslations('Portfolio');

  return (
    <section id="portfolio" className="py-28 relative z-10">
      {/* Background Glow */}
      <div className="glow-orb w-[600px] h-[600px] bg-blue-600 -top-40 -left-40" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-white tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-[#6b6f85] font-medium">Real-world case studies driving efficiency and automation.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: "-80px"}}
              transition={{delay: index * 0.1, type: "spring", stiffness: 80, damping: 20}}
              className={`group glass-panel rounded-3xl overflow-hidden flex flex-col cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 ${project.borderAccent}`}
            >
              {/* Top Gradient Banner */}
              <div className={`h-48 relative bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 dot-grid opacity-40" />
                
                {/* Impact Badge */}
                <motion.div
                  whileHover={{scale: 1.05}}
                  className="relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.1]"
                >
                  <TrendingUp size={16} className={project.accentColor} />
                  <span className="text-white font-bold text-sm">{project.impact}</span>
                </motion.div>

                {/* Category Label */}
                <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-xs font-bold text-white/30 uppercase tracking-widest">
                  {project.overlayLabel}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-7 flex-1 flex flex-col">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/[0.04] border border-white/[0.06] text-[#a0a3b5] rounded-full text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold mb-5 text-white group-hover:text-gradient transition-colors tracking-tight">
                  {project.title}
                </h3>
                
                <div className="space-y-3 flex-1 text-sm font-medium">
                  <div className="text-[#a0a3b5]">
                    <strong className="text-white/80">Problem:</strong> {project.problem}
                  </div>
                  <div className="text-[#a0a3b5]">
                    <strong className="text-white/80">Solution:</strong> {project.solution}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-6 pt-5 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-sm font-medium text-[#6b6f85] group-hover:text-white transition-colors">View case study</span>
                  <div className="w-9 h-9 rounded-full bg-white/[0.04] flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                    <ArrowUpRight className="text-[#6b6f85] group-hover:text-white transition-colors" size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
