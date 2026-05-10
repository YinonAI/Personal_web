'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Mail, ArrowRight} from 'lucide-react';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">{t('title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 font-medium">Ready to automate your workflows and scale intelligently?</p>
        </div>

        <motion.div 
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          className="glass-panel hover-glow p-10 rounded-3xl flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="flex-1 w-full text-center md:text-start md:rtl:text-end">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Start a Conversation</h3>
            <p className="text-slate-600 mb-8 font-medium">
              Whether you need a custom LLM agent, a unified data dashboard, or a complete Zapier/Make automation pipeline, let's architect the solution.
            </p>
            <a href="mailto:contact@example.com" className="hover-glow inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30">
              <Mail size={18} />
              contact@example.com
            </a>
          </div>

          <div className="flex flex-col gap-4 w-full md:w-auto">
            <a href="https://linkedin.com" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-blue-700 transition-colors">LinkedIn</span>
              <ArrowRight size={16} className="ml-auto rtl:rotate-180 rtl:mr-auto rtl:ml-0 text-slate-300 group-hover:text-blue-600" />
            </a>
            
            <a href="https://github.com" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">GitHub</span>
              <ArrowRight size={16} className="ml-auto rtl:rotate-180 rtl:mr-auto rtl:ml-0 text-slate-300 group-hover:text-slate-900" />
            </a>
          </div>
        </motion.div>

        <div className="mt-20 text-center text-sm font-medium text-slate-500">
          <p>© {new Date().getFullYear()} Architected with next-intl, Framer Motion, and Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
}
