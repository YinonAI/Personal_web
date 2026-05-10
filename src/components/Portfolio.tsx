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
    gradient: 'from-blue-500 to-cyan-400',
    bgGradient: 'from-blue-50 to-cyan-50',
    shadowClass: 'shadow-blue',
    tagBg: 'bg-blue-50 text-blue-600 border-blue-100',
    iconBg: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'ecommerce-ai',
    title: 'E-commerce AI Concierge',
    problem: 'High volume of repetitive support tickets overwhelming the human sales team.',
    solution: 'Deployed a custom LLM-powered sales agent trained on the product catalog.',
    impact: '45% Automated',
    tags: ['OpenAI', 'Python', 'LLM Agent'],
    overlayLabel: 'AI Implementation',
    gradient: 'from-violet-500 to-pink-500',
    bgGradient: 'from-violet-50 to-pink-50',
    shadowClass: 'shadow-violet',
    tagBg: 'bg-violet-50 text-violet-600 border-violet-100',
    iconBg: 'bg-violet-100 text-violet-600',
  },
  {
    id: 'fulfillment-pipeline',
    title: 'Automated Fulfillment Pipeline',
    problem: 'Manual data entry between CRM and shipping software caused 24h delays.',
    solution: 'Architected an end-to-end Make.com automation flow.',
    impact: '20h/week Saved',
    tags: ['Make.com', 'API', 'Automation'],
    overlayLabel: 'Smart Automation',
    gradient: 'from-emerald-500 to-teal-400',
    bgGradient: 'from-emerald-50 to-teal-50',
    shadowClass: 'shadow-emerald',
    tagBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    iconBg: 'bg-emerald-100 text-emerald-600',
  }
];

export default function Portfolio() {
  const t = useTranslations('Portfolio');

  return (
    <section id="portfolio" className="py-28 relative z-10">
      <div className="blob w-[500px] h-[500px] bg-blue-300 -top-40 -right-40" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-[#1a1a2e] tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-[#8888aa] font-medium">Real-world case studies driving efficiency and automation.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: "-80px"}}
              transition={{delay: index * 0.12, type: "spring", stiffness: 80, damping: 20}}
              className={`group glass-card hover-lift rounded-3xl overflow-hidden flex flex-col cursor-pointer ${project.shadowClass} hover:shadow-2xl`}
            >
              {/* Colorful Banner */}
              <div className={`h-44 relative bg-gradient-to-br ${project.bgGradient} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 soft-grid opacity-30" />
                
                {/* Gradient decorative circle */}
                <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br ${project.gradient} opacity-20`} />
                <div className={`absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${project.gradient} opacity-15`} />
                
                {/* Impact Badge */}
                <motion.div
                  whileHover={{scale: 1.05}}
                  className="relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-lg border border-white/60 shadow-lg"
                >
                  <TrendingUp size={16} className={`bg-gradient-to-r ${project.gradient} bg-clip-text`} style={{color: 'inherit'}} />
                  <span className="text-[#1a1a2e] font-bold text-sm">{project.impact}</span>
                </motion.div>

                {/* Category */}
                <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 text-xs font-bold text-[#1a1a2e]/30 uppercase tracking-widest">
                  {project.overlayLabel}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-7 flex-1 flex flex-col relative z-10">
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map(tag => (
                    <span key={tag} className={`px-3 py-1 ${project.tagBg} border rounded-full text-xs font-semibold`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold mb-5 text-[#1a1a2e] group-hover:text-violet-600 transition-colors tracking-tight">
                  {project.title}
                </h3>
                
                <div className="space-y-3 flex-1 text-sm font-medium">
                  <div className="text-[#555580]">
                    <strong className="text-[#1a1a2e]">Problem:</strong> {project.problem}
                  </div>
                  <div className="text-[#555580]">
                    <strong className="text-[#1a1a2e]">Solution:</strong> {project.solution}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-violet-100/30 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#8888aa] group-hover:text-violet-600 transition-colors">View case study</span>
                  <div className={`w-9 h-9 rounded-full ${project.iconBg} flex items-center justify-center group-hover:bg-gradient-to-r group-hover:${project.gradient} group-hover:text-white transition-all duration-300`}>
                    <ArrowUpRight size={16} />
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
