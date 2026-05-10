'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {ArrowRight, Mail, Sparkles} from 'lucide-react';
import {useEffect, useState} from "react";
import Particles, {initParticlesEngine} from "@tsparticles/react";
import {loadSlim} from "@tsparticles/slim";

export default function Hero() {
  const t = useTranslations('Hero');
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const words = t('headline').split(' ');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Aurora Background */}
      <div className="aurora-bg" />
      
      {/* Dot Grid */}
      <div className="absolute inset-0 dot-grid z-[1]" />

      {/* Interactive Particles */}
      <div className="absolute inset-0 z-[2] opacity-30">
        {init && (
          <Particles
            id="tsparticles"
            options={{
              background: { color: { value: "transparent" } },
              fpsLimit: 120,
              interactivity: {
                events: {
                  onHover: { enable: true, mode: "grab" },
                },
                modes: {
                  grab: { distance: 160, links: { opacity: 0.3 } },
                },
              },
              particles: {
                color: { value: "#6366f1" },
                links: {
                  color: "#8b5cf6",
                  distance: 180,
                  enable: true,
                  opacity: 0.15,
                  width: 1,
                },
                move: {
                  direction: "none",
                  enable: true,
                  outModes: { default: "bounce" },
                  random: true,
                  speed: 0.8,
                  straight: false,
                },
                number: { density: { enable: true }, value: 50 },
                opacity: { value: 0.3 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 2.5 } },
              },
              detectRetina: true,
            }}
          />
        )}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1, ease: [0.25, 0.46, 0.45, 0.94]}}
        >
          {/* Badge */}
          <motion.div
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{delay: 0.2, duration: 0.6}}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-lg text-sm font-medium text-purple-300"
          >
            <Sparkles size={14} className="text-purple-400" />
            AI Automation  •  Data Intelligence  •  Smart Systems
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05]" style={{fontFamily: 'var(--font-outfit), var(--font-inter), system-ui'}}>
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.3 + i * 0.06, duration: 0.6}}
                className={i >= 3 ? "text-gradient" : "text-white"}
              >
                {word}{' '}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.8, duration: 0.8}}
            dir="auto"
            className="text-lg md:text-xl text-[#a0a3b5] mb-14 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            {t('sub_headline')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 1, duration: 0.6}}
            className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <motion.a
              whileHover={{scale: 1.03, boxShadow: "0 0 40px rgba(139,92,246,0.3)"}}
              whileTap={{scale: 0.97}}
              href="#portfolio"
              className="flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300"
            >
              {t('cta_projects')}
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileHover={{scale: 1.03, borderColor: "rgba(139,92,246,0.4)"}}
              whileTap={{scale: 0.97}}
              href="#contact"
              className="flex items-center gap-2.5 bg-white/[0.04] backdrop-blur-lg text-white px-8 py-4 rounded-2xl font-semibold border border-white/[0.1] transition-all duration-300 hover:bg-white/[0.08]"
            >
              <Mail size={18} className="text-purple-400" />
              {t('cta_cv')}
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 1.5}}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{y: [0, 8, 0]}}
            transition={{duration: 2, repeat: Infinity, ease: "easeInOut"}}
            className="w-6 h-10 rounded-full border-2 border-white/10 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
