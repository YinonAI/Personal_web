'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Mail, ArrowRight} from 'lucide-react';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="py-24 bg-white border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-text-primary tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-4" />
          <p className="text-text-secondary font-medium">Ready to automate your workflows and scale intelligently?</p>
        </div>

        <motion.div 
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          className="premium-card p-10 flex flex-col md:flex-row gap-10 items-center bg-evergreen-50/30 border-evergreen-100"
        >
          {/* CTA */}
          <div className="flex-1 w-full text-center md:text-start md:rtl:text-end">
            <h3 className="text-2xl font-bold text-evergreen-900 mb-3 tracking-tight">Start a Conversation</h3>
            <p className="text-text-secondary mb-8 text-sm leading-relaxed max-w-md">
              Whether you need a custom LLM agent, a unified data dashboard, or a complete Zapier/Make automation pipeline, let&apos;s architect the solution together.
            </p>
            <a
              href="mailto:yinonai26@gmail.com"
              className="inline-flex items-center gap-2 bg-evergreen-900 text-white px-8 py-3.5 rounded-lg font-medium shadow-soft hover:bg-evergreen-800 transition-colors"
            >
              <Mail size={16} />
              yinonai26@gmail.com
            </a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3 w-full md:w-auto min-w-[200px]">
            <a href="https://linkedin.com" target="_blank" className="flex items-center justify-between p-4 rounded-lg bg-white border border-stone-200 hover:border-evergreen-900/30 hover:shadow-soft transition-all group">
              <span className="font-semibold text-text-primary group-hover:text-evergreen-900 transition-colors">LinkedIn</span>
              <ArrowRight size={14} className="text-stone-400 group-hover:text-evergreen-900 transition-colors group-hover:translate-x-1" />
            </a>
            
            <a href="https://github.com/YinonAI" target="_blank" className="flex items-center justify-between p-4 rounded-lg bg-white border border-stone-200 hover:border-evergreen-900/30 hover:shadow-soft transition-all group">
              <span className="font-semibold text-text-primary group-hover:text-evergreen-900 transition-colors">GitHub</span>
              <ArrowRight size={14} className="text-stone-400 group-hover:text-evergreen-900 transition-colors group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-20 text-center text-xs font-medium text-stone-400">
          <p>© {new Date().getFullYear()} Yinon.AI — Enterprise Automation & Data Intelligence</p>
        </div>
      </div>
    </section>
  );
}
