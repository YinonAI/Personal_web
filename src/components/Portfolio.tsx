'use client';

import {useTranslations} from 'next-intl';
import Image from 'next/image';
import {motion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';

const projects = [
  {
    id: 'retail-dashboard',
    title: 'Retail Performance Dashboard',
    problem: 'Management lacked real-time visibility into sales metrics and inventory bottlenecks.',
    solution: 'Built an interactive Power BI dashboard directly linked to the live SQL database.',
    impact: '15% increase in operational efficiency within Q1.',
    tags: ['Power BI', 'SQL', 'Data Modeling'],
    image: '/project1.png', // Placeholder for BI Report Screenshot
    overlayLabel: 'Business Intelligence'
  },
  {
    id: 'ecommerce-ai',
    title: 'E-commerce AI Concierge',
    problem: 'High volume of repetitive support tickets overwhelming the human sales team.',
    solution: 'Deployed a custom LLM-powered sales agent trained on the product catalog.',
    impact: 'Automated 45% of tickets. Instant resolution 24/7.',
    tags: ['OpenAI', 'Python', 'LLM Agent'],
    image: '/project2.png', // Placeholder for Chat Interaction GIF
    overlayLabel: 'AI Implementation'
  },
  {
    id: 'fulfillment-pipeline',
    title: 'Automated Fulfillment Pipeline',
    problem: 'Manual data entry between CRM and shipping software caused 24h delays.',
    solution: 'Architected an end-to-end Make.com automation flow.',
    impact: 'Reduced sync time to seconds. Saved 20+ hours/week.',
    tags: ['Make.com', 'API', 'Automation'],
    image: '/project3.png', // Placeholder for Automation Flow Diagram
    overlayLabel: 'Smart Automation'
  }
];

export default function Portfolio() {
  const t = useTranslations('Portfolio');

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">{t('title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-medium">Real-world case studies driving efficiency and automation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.map((project, index) => {
            const colSpan = index === 0 ? 'md:col-span-12 lg:col-span-8' : 
                          index === 1 ? 'md:col-span-6 lg:col-span-4' : 
                          index === 2 ? 'md:col-span-6 lg:col-span-6' : 'md:col-span-6 lg:col-span-6';
            const imageHeight = index === 0 ? 'h-[400px]' : 'h-64';
            
            return (
              <motion.div
                key={project.id}
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: "-100px"}}
                transition={{delay: index * 0.1, type: "spring", stiffness: 100}}
                className={`${colSpan} group`}
              >
                <div className="glass-panel hover-glow h-full rounded-3xl overflow-hidden flex flex-col cursor-pointer bg-white/70">
                  <div className={`w-full ${imageHeight} relative overflow-hidden bg-slate-100 flex items-center justify-center`}>
                    
                    {/* Placeholder image representation. Replace src with actual screenshots/GIFs */}
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback styling if placeholder images don't exist yet
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    
                    {/* Fallback gradient if image fails to load */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center -z-10">
                      <span className="text-slate-400 font-bold tracking-widest uppercase">{project.overlayLabel} Media</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Hover Reveal Overlay */}
                    <div className="absolute inset-0 bg-blue-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 text-center backdrop-blur-sm">
                      <h4 className="text-xl font-bold mb-3 tracking-tight">Business Impact</h4>
                      <p className="text-blue-100 font-medium text-lg px-4">{project.impact}</p>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-blue-50 border border-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-wide">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                        <ArrowUpRight className="text-slate-400 group-hover:text-white transition-colors" size={20} />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-blue-700 transition-colors">{project.title}</h3>
                    
                    <div className="space-y-3 flex-1 text-sm font-medium">
                      <div className="text-slate-600"><strong className="text-slate-900">Problem:</strong> {project.problem}</div>
                      <div className="text-slate-600"><strong className="text-slate-900">Solution:</strong> {project.solution}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
