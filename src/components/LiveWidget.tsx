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
        <h2 className="text-3xl font-extrabold mb-3 text-white tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
          Real-Time Data
        </h2>
        <div className="section-line mx-auto lg:mx-0 mb-4" />
        <p className="text-[#6b6f85] font-medium">Live telemetry simulation demonstrating real-time data handling.</p>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Activity className="text-emerald-400" size={16} />
            </div>
            <span className="font-mono text-xs font-bold text-[#a0a3b5] tracking-wider uppercase">System.Active_Stream</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Live</span>
          </div>
        </div>

        {/* Gauges */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/[0.03] rounded-2xl p-5 border border-white/[0.04]">
            <div className="flex items-center gap-2 text-[#6b6f85] font-semibold mb-3 text-xs uppercase tracking-wider">
              <Gauge size={12} />
              Engine Speed
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-white">
              {Math.round(rpm)} 
              <span className="text-sm text-[#6b6f85] ml-1">RPM</span>
            </div>
            {/* Mini bar */}
            <div className="mt-3 h-1 rounded-full bg-white/[0.04] overflow-hidden">
              <motion.div 
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                animate={{width: `${((rpm - 1000) / 500) * 100}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
          <div className="bg-white/[0.03] rounded-2xl p-5 border border-white/[0.04]">
            <div className="flex items-center gap-2 text-[#6b6f85] font-semibold mb-3 text-xs uppercase tracking-wider">
              <Thermometer size={12} />
              Core Temp
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-white">
              {temp.toFixed(1)} 
              <span className="text-sm text-[#6b6f85] ml-1">°C</span>
            </div>
            {/* Mini bar */}
            <div className="mt-3 h-1 rounded-full bg-white/[0.04] overflow-hidden">
              <motion.div 
                className={`h-full rounded-full ${temp > 88 ? 'bg-gradient-to-r from-amber-500 to-red-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-400'}`}
                animate={{width: `${((temp - 80) / 15) * 100}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
        </div>

        {/* System Logs */}
        <div>
          <div className="text-xs font-bold text-[#6b6f85] mb-3 uppercase tracking-wider pl-1">System Logs</div>
          <div className="bg-[#0a0a0f] rounded-2xl p-4 font-mono text-sm h-40 overflow-hidden relative border border-white/[0.04]">
            <div className="space-y-2">
              {logs.map(log => (
                <motion.div 
                  key={log.id}
                  initial={{opacity: 0, x: -10}}
                  animate={{opacity: 1, x: 0}}
                  className={`text-xs ${
                    log.type === 'error' ? 'text-red-400 font-bold' : 
                    log.type === 'warning' ? 'text-amber-400' : 'text-emerald-400/70'
                  }`}
                >
                  {log.text}
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-[#6b6f85]/50 italic text-xs">Waiting for initial telemetry...</div>}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
