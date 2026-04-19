import { motion } from 'motion/react';
import { Wind, ShieldCheck, CheckCircle2, Zap, Droplets, Filter, Settings2, Moon, Bot, Wrench } from 'lucide-react';
import { useState } from 'react';
import { MOCK_FORECAST, MOCK_HARDWARE } from '../constants';
import { cn } from '../lib/utils';

export default function PreBedScreen() {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="space-y-6 pb-32">
      <header className="pt-4 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-display font-black text-primary tracking-tighter">TONIGHT'S FORECAST</h2>
          <p className="text-text-muted text-[10px] uppercase font-bold tracking-widest mt-1">Proactive System Prep</p>
        </div>
        <div className="bg-bg border border-border-color px-3 py-1.5 rounded-full flex items-center gap-2">
          <Moon size={14} className="text-secondary" />
          <span className="text-[10px] font-bold text-text-main">9:30 PM</span>
        </div>
      </header>

      {/* Primary Forecast Insight */}
      <section className="card !p-6 bg-primary text-white relative overflow-hidden shadow-2xl shadow-primary/20 ring-1 ring-white/10">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} className="text-secondary" />
          <h3 className="text-xs font-black uppercase tracking-widest">Active Hybrid Mode</h3>
        </div>
        <p className="text-lg font-bold leading-tight mb-2">
          "{MOCK_FORECAST.summary}"
        </p>
        <p className="text-white/60 text-sm font-medium italic">
          {MOCK_FORECAST.suggestedMode}
        </p>
        
        {/* Readiness Score Bar */}
        <div className="mt-8 space-y-2">
           <div className="flex justify-between items-end">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Readiness Score</span>
              <span className="text-xl font-display font-black text-secondary">{MOCK_FORECAST.readinessScore}%</span>
           </div>
           <div className="h-2 bg-white/10 rounded-full overflow-hidden border border-white/5 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${MOCK_FORECAST.readinessScore}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-secondary shadow-[0_0_15px_rgba(100,181,246,0.6)]"
              />
           </div>
        </div>
      </section>

      {/* Agent Insight & Actions */}
      <section className="card !p-0 overflow-hidden border-border-color bg-white">
        <div className="bg-bg px-6 py-4 border-b border-border-color flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Bot size={18} className="text-white" />
          </div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary">AGENT INSIGHT</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-[13px] font-bold text-text-main leading-relaxed">
            {MOCK_FORECAST.agentInsight}
          </p>
          
          <div className="pt-4 space-y-3">
            <p className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-2 opacity-60">Action Taken</p>
            {MOCK_FORECAST.actionsTaken?.map((action, i) => (
              <div key={i} className="flex items-center gap-3 text-status-good">
                <CheckCircle2 size={14} className="flex-shrink-0" />
                <span className="text-xs font-bold">{action}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Health checklist matching PDF style */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 ml-1">
          <Wrench size={14} className="text-primary" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">HARDWARE CHECK</h3>
        </div>
        <div className="card !p-0 divide-y divide-border-color overflow-hidden bg-white">
          <HardwareRow 
             icon={<Droplets size={16} />}
             label="Water Tank"
             status={MOCK_HARDWARE.waterTank}
             isGood={true}
          />
          <HardwareRow 
             icon={<ShieldCheck size={16} />}
             label="Mask Seal"
             status={`Good (Replaced ${MOCK_HARDWARE.maskDegradation} days ago)`}
             isGood={true}
          />
           <HardwareRow 
             icon={<Filter size={16} />}
             label="Air Filter"
             status={MOCK_HARDWARE.filterStatus}
             isGood={false}
          />
        </div>
      </section>

      {/* Final Action Button matching PDF text */}
      <section className="pt-4">
        <button
          onClick={() => setIsReady(!isReady)}
          className={cn(
            "w-full py-8 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 shadow-2xl",
            isReady 
              ? "bg-status-good shadow-status-good/30 scale-[0.98]" 
              : "bg-primary shadow-primary/30 active:scale-95"
          )}
        >
          <span className="text-lg font-display font-black text-white relative z-10 tracking-[0.1em] uppercase">
            {isReady ? "MONITORING ACTIVE" : "INITIATE SLEEP SEQUENCE"}
          </span>
          {isReady && (
            <motion.div 
               className="absolute inset-0 bg-white/10"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
            />
          )}
        </button>
      </section>
    </div>
  );
}

function HardwareRow({ icon, label, status, isGood }: any) {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-bg/50 transition-colors">
       <div className={cn(
         "w-10 h-10 rounded-xl flex items-center justify-center",
         isGood ? "bg-bg text-primary" : "bg-status-warn/10 text-status-warn"
       )}>
         {icon}
       </div>
       <div className="flex-1">
          <p className="text-xs font-black uppercase tracking-tight text-text-main">{label}</p>
          <p className="text-[11px] font-bold text-text-muted mt-0.5">{status}</p>
       </div>
       <div className={cn(
         "w-2 h-2 rounded-full",
         isGood ? "bg-status-good" : "bg-status-warn animate-pulse"
       )} />
    </div>
  );
}
