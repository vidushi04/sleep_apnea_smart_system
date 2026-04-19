import { motion } from 'motion/react';
import { Activity, Moon, Bot, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'dashboard', label: 'Analysis', icon: Activity },
    { id: 'prebed', label: 'Forecast', icon: Sparkles },
    { id: 'copilot', label: 'Assistant', icon: Bot },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-10 pt-6">
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg to-transparent -z-10 h-32 pointer-events-none translate-y-8" />
      <div className="max-w-md mx-auto bg-white/80 backdrop-blur-xl border border-border-color rounded-[2rem] p-2 flex items-center justify-between shadow-2xl shadow-primary/10">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "relative flex-1 group transition-all duration-300",
                isActive ? "text-primary flex-[1.5]" : "text-text-muted hover:text-text-main"
              )}
            >
              <div className={cn(
                "flex flex-col items-center justify-center gap-1.5 py-4 px-2 relative z-10 transition-all duration-300",
                isActive ? "scale-100" : "scale-90 opacity-60"
              )}>
                <Icon 
                  size={20} 
                  className={cn(
                    "transition-all duration-300",
                    isActive ? "text-primary" : "text-text-muted"
                  )} 
                />
                <span className={cn(
                  "text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300",
                  isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                )}>
                  {tab.label}
                </span>
              </div>
              
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-primary/5 rounded-2xl -z-0"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="activeTabDot"
                  className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
