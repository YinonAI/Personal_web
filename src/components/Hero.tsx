'use client';

import {useTranslations} from 'next-intl';
import {motion} from 'framer-motion';
import {ArrowRight, Mail} from 'lucide-react';
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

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

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-slate-50">
      {/* Aurora Background */}
      <div className="aurora-bg" />

      {/* Interactive Nodes */}
      <div className="absolute inset-0 z-0 opacity-40">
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
                grab: { distance: 140, links: { opacity: 0.5 } },
              },
            },
            particles: {
              color: { value: "#2563eb" },
              links: {
                color: "#60a5fa",
                distance: 150,
                enable: true,
                opacity: 0.3,
                width: 1,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: false,
                speed: 1.5,
                straight: false,
              },
              number: { density: { enable: true }, value: 60 },
              opacity: { value: 0.4 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />
        )}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: "easeOut"}}
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full glass-panel text-sm font-semibold text-blue-700 bg-white/50 backdrop-blur-md shadow-sm border border-blue-100">
            AI Implementation • Data Intelligence • Automation
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            {t('headline').split(' ').map((word, i) => (
              <span key={i} className={i >= 3 ? "text-gradient" : "text-slate-900"}>{word} </span>
            ))}
          </h1>
          <p dir="auto" className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            {t('sub_headline')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              whileTap={{scale: 0.95}}
              href="#portfolio"
              className="hover-glow flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-600/30"
            >
              {t('cta_projects')}
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileTap={{scale: 0.95}}
              href="#contact"
              className="hover-glow flex items-center gap-2 bg-white/80 backdrop-blur text-slate-900 px-8 py-4 rounded-xl font-semibold border-2 border-slate-200"
            >
              <Mail size={18} />
              {t('cta_cv')}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
