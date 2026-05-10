'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {Mail, ArrowUpRight} from 'lucide-react';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="py-28 relative z-10">
      <div className="blob w-[500px] h-[500px] bg-violet-300 bottom-0 right-0" />
      <div className="blob w-[300px] h-[300px] bg-orange-300 bottom-20 left-20" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 text-[#1a1a2e] tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
            {t('title')}
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-[#8888aa] font-medium">Ready to automate your workflows and scale intelligently?</p>
        </motion.div>

        <motion.div 
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          className="glass-card hover-lift rounded-3xl p-10 flex flex-col md:flex-row gap-12 items-center shadow-violet transition-all duration-500 hover:shadow-2xl"
        >
          {/* CTA */}
          <div className="flex-1 w-full text-center md:text-start md:rtl:text-end relative z-10">
            <h3 className="text-2xl font-bold text-[#1a1a2e] mb-4 tracking-tight">Start a Conversation</h3>
            <p className="text-[#555580] mb-8 font-medium leading-relaxed">
              Whether you need a custom LLM agent, a unified data dashboard, or a complete Zapier/Make automation pipeline, let&apos;s architect the solution.
            </p>
            <motion.a
              whileHover={{scale: 1.04, y: -2}}
              whileTap={{scale: 0.97}}
              href="mailto:yinonai26@gmail.com"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40"
            >
              <Mail size={18} />
              yinonai26@gmail.com
            </motion.a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3 w-full md:w-auto min-w-[240px] relative z-10">
            <a href="https://linkedin.com" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/80 border border-blue-100 hover:border-blue-200 hover:shadow-blue transition-all group">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </div>
              <span className="font-semibold text-[#555580] group-hover:text-blue-600 transition-colors">LinkedIn</span>
              <ArrowUpRight size={14} className="ml-auto rtl:mr-auto rtl:ml-0 text-[#8888aa] group-hover:text-blue-600 transition-colors" />
            </a>
            
            <a href="https://github.com/YinonAI" target="_blank" className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/80 border border-slate-200 hover:border-violet-200 hover:shadow-violet transition-all group">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#555580] group-hover:bg-[#1a1a2e] group-hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </div>
              <span className="font-semibold text-[#555580] group-hover:text-[#1a1a2e] transition-colors">GitHub</span>
              <ArrowUpRight size={14} className="ml-auto rtl:mr-auto rtl:ml-0 text-[#8888aa] group-hover:text-[#1a1a2e] transition-colors" />
            </a>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-20 text-center text-sm font-medium text-[#8888aa]">
          <p>© {new Date().getFullYear()} Yinon.AI — Architected with Next.js, Framer Motion & Tailwind CSS</p>
        </div>
      </div>
    </section>
  );
}
