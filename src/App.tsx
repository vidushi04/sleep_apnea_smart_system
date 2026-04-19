import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import DashboardScreen from './components/DashboardScreen';
import PreBedScreen from './components/PreBedScreen';
import CopilotScreen from './components/CopilotScreen';
import { Menu, Bell } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-bg flex flex-col max-w-md mx-auto relative overflow-x-hidden shadow-2xl ring-1 ring-border-color">
      {/* Top Header */}
      <header className="px-6 py-6 flex items-center justify-between sticky top-0 z-40 bg-bg/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-display font-black text-xl">S</span>
          </div>
          <div>
            <h1 className="text-sm font-display font-bold tracking-tight text-primary">SomnoGuard</h1>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-status-good" />
              <span className="text-[10px] uppercase font-bold text-text-muted tracking-widest leading-none">Restorative Rest</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full bg-card-bg border border-border-color flex items-center justify-center text-text-muted hover:text-primary transition-colors">
            <Bell size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="h-full"
          >
            {activeTab === 'dashboard' && <DashboardScreen onNavigate={setActiveTab} />}
            {activeTab === 'prebed' && <PreBedScreen />}
            {activeTab === 'copilot' && <CopilotScreen />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
