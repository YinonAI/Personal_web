'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {TrendingUp, ArrowRight} from 'lucide-react';

const projects = [
  {
    id: 'retail-dashboard',
    title: 'Retail Performance Dashboard',
    problem: 'Management lacked real-time visibility into sales metrics and inventory bottlenecks.',
    solution: 'Built an interactive Power BI dashboard directly linked to the live SQL database.',
    impact: '+15% Efficiency',
    tags: ['Power BI', 'SQL', 'Data Modeling'],
    category: 'Business Intelligence',
  },
  {
    id: 'ecommerce-ai',
    title: 'E-commerce AI Concierge',
    problem: 'High volume of repetitive support tickets overwhelming the human sales team.',
    solution: 'Deployed a custom LLM-powered sales agent trained on the product catalog.',
    impact: '45% Automated',
    tags: ['OpenAI', 'Python', 'LLM Agent'],
    category: 'AI Implementation',
  },
  {
    id: 'fulfillment-pipeline',
    title: 'Automated Fulfillment Pipeline',
    problem: 'Manual data entry between CRM and shipping software caused 24h delays.',
    solution: 'Architected an end-to-end Make.com automation flow.',
    impact: '20h/week Saved',
    tags: ['Make.com', 'API', 'Automation'],
    category: 'Smart Automation',
  }
];

export default function Portfolio() {
  const t = useTranslations('Portfolio');

  return (
    <section id="portfolio" className="py-24 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-text-primary tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-4" />
          <p className="text-text-secondary font-medium">Real-world case studies driving efficiency and automation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: index * 0.1}}
              className="premium-card flex flex-col cursor-pointer group"
            >
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-xs font-bold text-evergreen-900 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-sand-100 text-sand-500 rounded-md text-xs font-bold">
                    <TrendingUp size={12} />
                    {project.impact}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 text-text-primary group-hover:text-evergreen-900 transition-colors">
                  {project.title}
                </h3>
                
                <div className="space-y-4 flex-1 text-sm">
                  <div>
                    <span className="text-text-secondary font-medium block mb-1">Challenge</span>
                    <p className="text-text-primary leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-text-secondary font-medium block mb-1">Solution</span>
                    <p className="text-text-primary leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-100">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-stone-100 text-text-secondary rounded text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-evergreen-900 group-hover:translate-x-1 transition-transform">
                    View full case study <ArrowRight size={14} />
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
