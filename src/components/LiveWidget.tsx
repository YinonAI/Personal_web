'use client';

import {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {Activity, Server, Database} from 'lucide-react';

export default function LiveWidget() {
  const [cpu, setCpu] = useState(45);
  const [mem, setMem] = useState(62);
  const [logs, setLogs] = useState<{id: number, text: string, type: 'info'|'warning'|'error'}[]>([]);

  useEffect(() => {
    let id = 0;
    const interval = setInterval(() => {
      const newCpu = Math.max(10, Math.min(95, cpu + (Math.random() * 20 - 10)));
      const newMem = Math.max(40, Math.min(85, mem + (Math.random() * 10 - 5)));
      
      setCpu(newCpu);
      setMem(newMem);

      if (Math.random() > 0.8) {
        id++;
        let type: 'info'|'warning'|'error' = 'info';
        let text = `[OK] Node synchronization complete.`;
        
        if (newCpu > 85) {
          type = 'warning';
          text = `[WARN] High CPU load detected: ${newCpu.toFixed(0)}%`;
        }
        if (newMem > 80) {
          type = 'error';
          text = `[ERR] Memory usage critical: ${newMem.toFixed(0)}%`;
        }

        setLogs(prev => [{id, text, type}, ...prev].slice(0, 5));
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [cpu, mem]);

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2 text-text-primary" style={{fontFamily: 'var(--font-outfit)'}}>
          Live Telemetry
        </h2>
        <p className="text-sm text-text-secondary">Real-time system monitoring simulation.</p>
      </div>

      <div className="bg-white border border-stone-200 rounded-lg p-5 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-2 text-text-primary">
            <Server size={14} className="text-evergreen-900" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">Production_Cluster</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Live</span>
          </div>
        </div>

        {/* Gauges */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-stone-50 rounded p-4 border border-stone-200/60">
            <div className="flex items-center gap-1.5 text-stone-500 mb-2 text-[10px] font-bold uppercase tracking-wider">
              <Activity size={12} />
              CPU Load
            </div>
            <div className="text-2xl font-mono font-medium text-text-primary">
              {cpu.toFixed(1)}<span className="text-xs text-stone-400 ml-1">%</span>
            </div>
            <div className="mt-2 h-1 rounded bg-stone-200 overflow-hidden">
              <motion.div 
                className={`h-full bg-evergreen-900`}
                animate={{width: `${cpu}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
          <div className="bg-stone-50 rounded p-4 border border-stone-200/60">
            <div className="flex items-center gap-1.5 text-stone-500 mb-2 text-[10px] font-bold uppercase tracking-wider">
              <Database size={12} />
              Memory
            </div>
            <div className="text-2xl font-mono font-medium text-text-primary">
              {mem.toFixed(1)}<span className="text-xs text-stone-400 ml-1">%</span>
            </div>
            <div className="mt-2 h-1 rounded bg-stone-200 overflow-hidden">
              <motion.div 
                className={`h-full ${mem > 75 ? 'bg-sand-500' : 'bg-evergreen-600'}`}
                animate={{width: `${mem}%`}}
                transition={{duration: 0.5}}
              />
            </div>
          </div>
        </div>

        {/* Logs */}
        <div>
          <div className="text-[10px] font-bold text-stone-400 mb-2 uppercase tracking-wider">System Event Log</div>
          <div className="bg-stone-900 rounded p-3 font-mono text-xs h-32 overflow-hidden relative shadow-inner">
            <div className="space-y-1.5">
              {logs.map(log => (
                <motion.div 
                  key={log.id}
                  initial={{opacity: 0, x: -5}}
                  animate={{opacity: 1, x: 0}}
                  className={`flex gap-2 ${
                    log.type === 'error' ? 'text-red-400' : 
                    log.type === 'warning' ? 'text-amber-400' : 'text-emerald-400/80'
                  }`}
                >
                  <span className="text-stone-600">[{new Date().toLocaleTimeString([], {hour12:false, second:'2-digit'})}]</span>
                  {log.text}
                </motion.div>
              ))}
              {logs.length === 0 && <div className="text-stone-500 italic">Awaiting events...</div>}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-stone-900 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
