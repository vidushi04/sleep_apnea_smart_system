import { motion } from 'motion/react';
import { Activity, Droplets, Wind, AlertCircle, Clock, Star, Info, ShieldCheck, Zap, Bot, ChevronRight } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  ResponsiveContainer, 
  YAxis, 
  XAxis, 
  Tooltip, 
  ComposedChart, 
  Area, 
  ReferenceLine, 
  ReferenceArea,
  Dot,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';
import { MOCK_NIGHTLY_DATA, PRESSURE_NORM } from '../constants';
import { cn } from '../lib/utils';

const COMPLIANCE_DATA = [
  { day: 'Mon', efficiency: 78, hours: 6.5 },
  { day: 'Tue', efficiency: 82, hours: 7.2 },
  { day: 'Wed', efficiency: 75, hours: 5.8 },
  { day: 'Thu', efficiency: 88, hours: 7.5 },
  { day: 'Fri', efficiency: 84, hours: 7.0 },
  { day: 'Sat', efficiency: 91, hours: 8.2 },
  { day: 'Sun', efficiency: 84, hours: 7.4 },
];

export default function DashboardScreen({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  const { score, totalSleepTime, oia, vitals, events } = MOCK_NIGHTLY_DATA;

  const chartData = vitals.map(v => ({
    ...v,
    eventLabel: events.find(e => e.time === v.time) ? 'Apnea Event' : null
  }));

  return (
    <div className="space-y-6 pb-32">
      {/* System Status Header */}
      <div className="flex items-center justify-between px-1">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-status-good animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-text-muted">Real-time Link: Active</span>
         </div>
         <span className="text-[10px] font-bold text-primary italic">Sync: 17:38</span>
      </div>

      {/* Proactive Agent Insight - New Feature from PDF */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card !p-0 overflow-hidden bg-primary text-white shadow-xl shadow-primary/20 cursor-pointer group hover:scale-[1.01] transition-transform"
        onClick={() => onNavigate?.('copilot')}
      >
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-widest">Assistant Insight</span>
          </div>
          <ChevronRight size={14} className="opacity-40 group-hover:translate-x-1 transition-transform" />
        </div>
        <div className="p-6">
           <p className="text-sm font-bold leading-relaxed mb-3 italic">
            "Good morning. You had a solid 7.5 hours of sleep, but I noticed some mask leakage around 3:00 AM. Tap to see why it happened."
           </p>
           <div className="flex items-center gap-3">
              <div className="px-2 py-1 bg-white/10 rounded text-[9px] font-black uppercase tracking-widest">Exertion Recovery</div>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <span className="text-[9px] font-bold text-white/40">Correlation Detected</span>
           </div>
        </div>
      </motion.section>

      {/* Primary Analytics Deck */}
      <section className="grid grid-cols-12 gap-4">
        {/* Core Recovery Score */}
        <div className="col-span-12 card !p-6 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-white to-bg/30">
          <div className="absolute top-4 left-6 flex items-center gap-2 opacity-50">
            <ShieldCheck size={14} className="text-primary" />
            <span className="text-[9px] font-black uppercase tracking-widest">Clinical Recovery Index</span>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 mb-2"
          >
           <div className="text-7xl font-display font-black text-primary tracking-tighter leading-none">{score}</div>
          </motion.div>
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted opacity-60">Optimal State Target</div>

          <div className="w-full mt-8 pt-6 border-t border-border-color grid grid-cols-2 gap-8">
            <div className="text-center">
              <p className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">Effective Usage</p>
              <p className="text-lg font-bold text-primary">{totalSleepTime}</p>
            </div>
            <div className="text-center">
              <p className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">Mean AHI</p>
              <p className="text-lg font-bold text-status-good">1.4 <span className="text-[10px] uppercase">index</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Pressure Analysis */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-secondary" />
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Nightly Airflow Support</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[9px] font-bold text-text-muted uppercase">Airflow</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-status-warn" />
              <span className="text-[9px] font-bold text-text-muted uppercase">Event</span>
            </div>
          </div>
        </div>

        <div className="card !p-0 overflow-hidden bg-white">
          <div className="h-64 px-2 pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="pressureGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2d5a88" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#2d5a88" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f4f8" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#5c7080', fontSize: 9, fontWeight: 700 }} 
                  minTickGap={30}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#5c7080', fontSize: 8, fontWeight: 700 }}
                  domain={[4, 14]}
                  ticks={[6, 8, 10, 12]}
                />
                <Tooltip 
                  cursor={{ stroke: '#2d5a88', strokeWidth: 1, strokeDasharray: '4 4' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white border border-border-color p-3 rounded-xl shadow-2xl text-[10px]">
                          <p className="font-black text-primary mb-2 border-b border-bg pb-1 uppercase tracking-widest">{data.time}</p>
                          <div className="space-y-1.5">
                            <div className="flex justify-between gap-6">
                              <span className="text-text-muted font-bold">Airflow Level:</span>
                              <span className="text-primary font-black">{data.pressure} cmH2O</span>
                            </div>
                            <div className="flex justify-between gap-6">
                              <span className="text-text-muted font-bold">Blood Oxygen:</span>
                              <span className="text-status-good font-black">{data.o2Level}%</span>
                            </div>
                            {data.eventLabel && (
                              <div className="mt-2 pt-2 border-t border-bg flex items-center gap-2 text-status-warn font-black italic">
                                <AlertCircle size={10} />
                                EVENT DETECTED
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                
                <ReferenceArea 
                  {...({
                    y1: 6,
                    y2: 9,
                    fill: "#2d5a88",
                    fillOpacity: 0.03,
                    strokeOpacity: 0
                  } as any)}
                />
                
                <ReferenceLine 
                  y={PRESSURE_NORM} 
                  stroke="#2d5a88" 
                  strokeDasharray="4 4" 
                  strokeOpacity={0.2} 
                />

                <Area 
                  type="stepAfter" 
                  dataKey="pressure" 
                  stroke="#2d5a88" 
                  strokeWidth={2.5} 
                  fill="url(#pressureGradient)" 
                  isAnimationActive={true}
                />

                <Line
                  type="monotone"
                  dataKey="pressure"
                  stroke="none"
                  dot={(props: any) => {
                    const { cx, cy, payload } = props;
                    if (payload.eventLabel) {
                      return (
                        <g key={payload.time}>
                          <circle cx={cx} cy={cy} r={8} fill="#ff9800" fillOpacity={0.2} className="animate-pulse" />
                          <circle cx={cx} cy={cy} r={3} fill="#ff9800" stroke="#fff" strokeWidth={1} />
                        </g>
                      );
                    }
                    return null;
                  }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-bg/50 px-6 py-3 flex items-center justify-between border-t border-border-color">
             <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                   <span className="text-[9px] font-bold text-text-muted uppercase tracking-tighter">Target Zone: 6–9 cmH2O</span>
                </div>
             </div>
             <div className="flex items-center gap-1.5 opacity-60">
                <Info size={10} className="text-text-muted" />
                <span className="text-[8px] font-black uppercase tracking-widest text-text-muted">Smart adjustment active</span>
             </div>
          </div>
        </div>
      </section>

      {/* Therapy Observation */}
      <section className="card !p-4 border-l-4 border-l-status-good flex items-start gap-4 bg-white/60">
        <div className="w-10 h-10 rounded-xl bg-status-good/10 flex items-center justify-center text-status-good flex-shrink-0 mt-0.5">
          <Star size={18} fill="currentColor" fillOpacity={0.2} />
        </div>
        <div>
           <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-status-good mb-1">Clinical Observation</h4>
           <p className="text-[13px] font-bold text-text-main leading-relaxed">
             {oia.observation} <span className="text-text-muted font-medium">{oia.action}</span>
           </p>
        </div>
      </section>

      {/* Weekly Usage & Quality */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-primary" />
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Usage & Sleep Quality</h3>
          </div>
          <span className="text-[9px] font-bold text-primary underline underline-offset-2">Weekly Summary</span>
        </div>
        
        <div className="px-1 text-[11px] text-text-muted font-medium mb-1">
          Tracking how long you use the system and how well you are sleeping helps identify long-term improvements.
        </div>
        <div className="card h-48 !p-4 bg-white relative overflow-hidden group">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={COMPLIANCE_DATA} margin={{ top: 20, right: 0, left: -25, bottom: 0 }}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#5c7080', fontSize: 10, fontWeight: 800 }} 
              />
              <Tooltip 
                cursor={{ fill: '#f0f4f8', opacity: 0.5 }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-primary text-white p-2.5 rounded-lg shadow-xl text-[10px]">
                        <p className="font-black uppercase tracking-widest mb-1.5 opacity-60">{data.day}</p>
                        <div className="space-y-1 font-bold">
                          <p className="flex justify-between gap-4">Sleep Quality: <span className="text-secondary">{data.efficiency}%</span></p>
                          <p className="flex justify-between gap-4">Usage Time: <span className="text-secondary">{data.hours}h</span></p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar 
                dataKey="efficiency" 
                fill="#2d5a88" 
                radius={[4, 4, 4, 4]} 
                barSize={16}
                className="transition-all duration-300"
              />
              <Bar 
                dataKey="hours" 
                fill="#64b5f6" 
                radius={[4, 4, 4, 4]} 
                barSize={6}
              />
            </BarChart>
          </ResponsiveContainer>
          <div className="absolute top-4 right-4 flex flex-col gap-1.5 items-end opacity-40">
            <div className="flex items-center gap-2">
               <span className="text-[8px] font-black uppercase text-text-muted">Quality</span>
               <div className="w-2 h-2 rounded-sm bg-primary" />
            </div>
            <div className="flex items-center gap-2">
               <span className="text-[8px] font-black uppercase text-text-muted">Hours</span>
               <div className="w-2 h-2 rounded-sm bg-secondary" />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Telemetry Grid */}
      <section className="grid grid-cols-2 gap-4">
        <MetricCard 
          label="Oxygen Consistency" 
          value="95.2%" 
          data={vitals} 
          dataKey="o2Level" 
          color="#2d5a88" 
          description="Mean SPO2"
        />
        <MetricCard 
          label="Heart Variability" 
          value="64 bpm" 
          data={vitals} 
          dataKey="heartRate" 
          color="#64b5f6" 
          description="Resting Average"
        />
      </section>
    </div>
  );
}

function MetricCard({ label, value, data, dataKey, color, description }: any) {
  return (
    <div className="card !p-4 bg-white/80">
      <p className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <p className="text-xl font-black text-primary tracking-tighter">{value}</p>
      </div>
      <p className="text-[8px] font-bold text-text-muted mb-3 opacity-60 uppercase">{description}</p>
      <div className="h-10 mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2} 
              dot={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
