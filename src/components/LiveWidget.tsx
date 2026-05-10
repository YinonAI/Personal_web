'use client';

import {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {Activity, Gauge, Thermometer} from 'lucide-react';

export default function LiveWidget() {
  const [rpm, setRpm] = useState(1200);
  const [temp, setTemp] = useState(85.5);
  const [logs, setLogs] = useState<{id: number, text: string, type: 'info'|'warning'|'error'}[]>([]);

  useEffect(() => {
    let id = 0;
    const interval = setInterval(() => {
      const newRpm = 1200 + Math.random() * 300 - 150;
      const newTemp = 85.5 + Math.random() * 5 - 2.5;
      
      setRpm(newRpm);
      setTemp(newTemp);

      if (Math.random() > 0.8) {
        id++;
        let type: 'info'|'warning'|'error' = 'info';
        let text = `[SYS] Normal telemetry received.`;
        
        if (newTemp > 89) {
          type = 'warning';
          text = `[WARN] Temperature approaching threshold: ${newTemp.toFixed(1)}C`;
        }
        if (newRpm > 1450) {
          type = 'error';
          text = `[ERR] RPM spike detected: ${Math.round(newRpm)} RPM`;
        }

        setLogs(prev => [{id, text, type}, ...prev].slice(0, 5));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full relative z-10">
      <div className="text-center lg:text-start lg:rtl:text-end mb-10">
        <h2 className="text-3xl font-extrabold mb-3 text-[#1a1a2e] tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
          Real-Time Data
        </h2>
        <div className="section-line mx-auto lg:mx-0 mb-4" />
        <p className="text-[#8888aa] font-medium">Live telemetry simulation demonstrating real-time data handling.</p>
      </div>

      <div className="glass-card rounded-3xl p-6 md:p-8 shadow-blue">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-5 border-b border-violet-100/50 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Activity className="text-emerald-600" size={16} />
            </div>
            <span className="font-mono text-xs font-bold text-[#555580] tracking-wider uppercase">System.Active_Stream</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-emerald-600">Live</span>
          </div>
        </div>

        {/* Gauges */}
        <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
          <div className="bg-blue-50/60 rounded-2xl p-5 border border-blue-100/50">
            <div className="flex items-center gap-2 text-blue-500 font-semibold mb-3 text-xs uppercase tracking-wider">
              <Gauge size={12} />
              Engine Speed
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-[#1a1a2e]">
              {Math.round(rpm)} 
              <span className="text-sm text-[#8888aa] ml-1">RPM</span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-blue-100 overflow-hidden">
              <motion.div 
                className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"
                animate={{width: `${((rpm - 1000) / 500) * 100}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
          <div className="bg-orange-50/60 rounded-2xl p-5 border border-orange-100/50">
            <div className="flex items-center gap-2 text-orange-500 font-semibold mb-3 text-xs uppercase tracking-wider">
              <Thermometer size={12} />
              Core Temp
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-[#1a1a2e]">
              {temp.toFixed(1)} 
              <span className="text-sm text-[#8888aa] ml-1">°C</span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-orange-100 overflow-hidden">
              <motion.div 
                className={`h-full rounded-full ${temp > 88 ? 'bg-gradient-to-r from-orange-400 to-red-400' : 'bg-gradient-to-r from-emerald-400 to-teal-400'}`}
                animate={{width: `${((temp - 80) / 15) * 100}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
        </div>

        {/* Logs */}
        <div className="relative z-10">
          <div className="text-xs font-bold text-[#8888aa] mb-3 uppercase tracking-wider pl-1">System Logs</div>
          <div className="bg-[#1a1a2e] rounded-2xl p-4 font-mono text-sm h-40 overflow-hidden relative">
            <div className="space-y-2">
              {logs.map(log => (
                <motion.div 
                  key={log.id}
                  initial={{opacity: 0, x: -10}}
                  animate={{opacity: 1, x: 0}}
                  className={`text-xs ${
                    log.type === 'error' ? 'text-red-400 font-bold' : 
                    log.type === 'warning' ? 'text-amber-400' : 'text-emerald-400/80'
                  }`}
                >
                  {log.text}
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-600 italic text-xs">Waiting for initial telemetry...</div>}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#1a1a2e] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
