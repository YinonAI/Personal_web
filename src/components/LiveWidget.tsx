'use client';

import {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {Activity} from 'lucide-react';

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
        <h2 className="text-3xl font-bold mb-3 text-slate-900 tracking-tight">Real-Time Data</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mx-auto lg:mx-0 mb-4" />
        <p className="text-slate-600 font-medium">Live telemetry simulation demonstrating real-time data handling.</p>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/60">
          <div className="flex items-center gap-3">
            <Activity className="text-blue-600 animate-pulse" />
            <span className="font-mono text-sm font-bold text-slate-700 tracking-wider">SYSTEM.ACTIVE_STREAM</span>
          </div>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-slate-200" />
            <div className="w-3 h-3 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/60 rounded-2xl p-6 border border-white/80 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 font-semibold mb-2 text-sm uppercase tracking-wider">
              Engine Speed
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-slate-900">{Math.round(rpm)} <span className="text-base text-slate-500">RPM</span></div>
          </div>
          <div className="bg-white/60 rounded-2xl p-6 border border-white/80 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 font-semibold mb-2 text-sm uppercase tracking-wider">
              Core Temp
            </div>
            <div className="text-3xl md:text-4xl font-mono font-bold text-slate-900">{temp.toFixed(1)} <span className="text-base text-slate-500">°C</span></div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider pl-2">System Logs</div>
          <div className="bg-slate-900 rounded-2xl p-4 font-mono text-sm text-slate-400 h-40 overflow-hidden relative shadow-inner">
            <div className="space-y-2">
              {logs.map(log => (
                <motion.div 
                  key={log.id}
                  initial={{opacity: 0, x: -10}}
                  animate={{opacity: 1, x: 0}}
                  className={`${
                    log.type === 'error' ? 'text-red-400 font-bold' : 
                    log.type === 'warning' ? 'text-yellow-400' : 'text-emerald-400'
                  }`}
                >
                  {log.text}
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-slate-600 italic">Waiting for initial telemetry...</div>}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
