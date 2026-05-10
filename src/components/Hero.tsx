'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {ArrowRight, Mail, Sparkles, Zap} from 'lucide-react';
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
      {/* Colorful Aurora */}
      <div className="aurora-light" />
      
      {/* Soft Grid */}
      <div className="absolute inset-0 soft-grid z-[1]" />

      {/* Floating Color Blobs */}
      <div className="blob w-[400px] h-[400px] bg-violet-400 top-20 -right-20 z-[1]" />
      <div className="blob w-[300px] h-[300px] bg-pink-400 bottom-20 -left-20 z-[1]" />
      <div className="blob w-[250px] h-[250px] bg-orange-300 top-1/2 left-1/3 z-[1]" />

      {/* Interactive Particles */}
      <div className="absolute inset-0 z-[2] opacity-25">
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
                color: { value: ["#7c3aed", "#ec4899", "#3b82f6", "#f97316"] },
                links: {
                  color: "#a855f7",
                  distance: 180,
                  enable: true,
                  opacity: 0.12,
                  width: 1,
                },
                move: {
                  direction: "none",
                  enable: true,
                  outModes: { default: "bounce" },
                  random: true,
                  speed: 0.6,
                  straight: false,
                },
                number: { density: { enable: true }, value: 40 },
                opacity: { value: 0.35 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 3 } },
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
            className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-lg border border-violet-200/50 text-sm font-semibold text-violet-700 shadow-violet"
          >
            <Sparkles size={14} className="text-violet-500" />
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
                className={i >= 3 ? "text-gradient-vivid" : "text-[#1a1a2e]"}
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
            className="text-lg md:text-xl text-[#555580] mb-14 max-w-2xl mx-auto leading-relaxed font-medium"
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
              whileHover={{scale: 1.04, y: -2}}
              whileTap={{scale: 0.97}}
              href="#portfolio"
              className="flex items-center gap-2.5 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 text-white px-9 py-4 rounded-2xl font-semibold shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40"
            >
              {t('cta_projects')}
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileHover={{scale: 1.04, y: -2}}
              whileTap={{scale: 0.97}}
              href="#contact"
              className="flex items-center gap-2.5 bg-white/80 backdrop-blur-lg text-[#1a1a2e] px-9 py-4 rounded-2xl font-semibold border border-violet-200/50 shadow-lg shadow-violet-100/30 transition-all duration-300 hover:border-violet-300 hover:shadow-violet-200/50"
            >
              <Mail size={18} className="text-violet-500" />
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
            className="w-6 h-10 rounded-full border-2 border-violet-300/30 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
