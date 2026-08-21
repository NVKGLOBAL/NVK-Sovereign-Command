import React from 'react';
import { NVK_DIVISIONS, PRO_TIERS } from '../constants';
import { ViewType } from '../types';
import { Terminal, LayoutDashboard, BookOpenCheck, Zap, ChevronRight, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentDivision: string;
  setCurrentDivision: (id: string) => void;
  view: ViewType;
  setView: (v: ViewType) => void;
  currentTier: string;
}

const listContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.03 }
  }
};

const listItemVariants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 220, damping: 22 } }
};

const Sidebar: React.FC<SidebarProps> = ({ 
  currentDivision, 
  setCurrentDivision, 
  view, 
  setView,
  currentTier
}) => {
  const activeTier = PRO_TIERS.find(t => t.id === currentTier) || PRO_TIERS[0];

  return (
    <div className="flex flex-col h-full bg-[#07080f] select-none border-r border-white/5 font-sans blueprint-grid-fine">
      {/* Sidebar Header */}
      <div className="p-8 pb-6 border-b border-white/5 relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        
        <div className="flex items-center gap-3.5 mb-2.5">
          <motion.div 
            whileHover={{ rotate: 90 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="w-9 h-9 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/25 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
          >
            <LayoutGrid size={16} className="text-blue-400" />
          </motion.div>
          <div className="font-rajdhani text-2xl font-bold tracking-[0.18em] text-white">
            NVK <span className="text-blue-500">GLOBAL</span>
          </div>
        </div>
        <div className="text-[8px] font-mono text-slate-600 uppercase tracking-[0.45em] ml-1">Sovereign Command v3.5</div>
      </div>

      <nav className="flex-1 overflow-y-auto px-6 py-8 space-y-10 custom-scrollbar">
        {/* Core Systems Section */}
        <section className="space-y-4">
          <div className="text-[9px] font-black uppercase text-slate-600 tracking-[0.3em] ml-2">Sovereign Deck</div>
          <div className="space-y-1.5">
            <motion.button 
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setCurrentDivision('global');
                setView('dashboard');
              }}
              className={`group w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all border relative overflow-hidden ${
                view === 'dashboard' && currentDivision === 'global' 
                  ? 'bg-blue-600/10 border-blue-500/30 text-blue-400 shadow-[0_10px_30px_rgba(59,130,246,0.1)]' 
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3.5 relative z-10">
                <LayoutDashboard size={16} strokeWidth={2} />
                <span className="text-[11px] font-black uppercase tracking-widest font-rajdhani">Global Command</span>
              </div>
              <ChevronRight size={12} className={`relative z-10 transition-all ${view === 'dashboard' && currentDivision === 'global' ? 'opacity-100 text-blue-400' : 'opacity-0 group-hover:opacity-40 group-hover:translate-x-1'}`} />
            </motion.button>

            <motion.button 
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setView('research')}
              className={`group w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all border relative overflow-hidden ${
                view === 'research' 
                  ? 'bg-emerald-600/10 border-emerald-500/30 text-emerald-400 shadow-[0_10px_30px_rgba(16,185,129,0.1)]' 
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3.5 relative z-10">
                <Terminal size={16} strokeWidth={2} />
                <span className="text-[11px] font-black uppercase tracking-widest font-rajdhani">Research Node</span>
              </div>
              <ChevronRight size={12} className={`relative z-10 transition-all ${view === 'research' ? 'opacity-100 text-emerald-400' : 'opacity-0 group-hover:opacity-40 group-hover:translate-x-1'}`} />
            </motion.button>

            <motion.button 
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setView('booklet')}
              className={`group w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all border relative overflow-hidden ${
                view === 'booklet' 
                  ? 'bg-purple-600/10 border-purple-500/30 text-purple-400 shadow-[0_10px_30px_rgba(168,85,247,0.1)]' 
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3.5 relative z-10">
                <BookOpenCheck size={16} strokeWidth={2} />
                <span className="text-[11px] font-black uppercase tracking-widest font-rajdhani">Capital Stack</span>
              </div>
              <ChevronRight size={12} className={`relative z-10 transition-all ${view === 'booklet' ? 'opacity-100 text-purple-400' : 'opacity-0 group-hover:opacity-40 group-hover:translate-x-1'}`} stopColor="currentColor" />
            </motion.button>
          </div>
        </section>

        {/* Divisions Section */}
        <section className="space-y-4">
          <div className="text-[9px] font-black uppercase text-slate-600 tracking-[0.3em] ml-2">Division Matrix</div>
          <motion.div 
            variants={listContainerVariants}
            initial="hidden"
            animate="show"
            className="space-y-1"
          >
            {NVK_DIVISIONS.map((div) => {
              const isActive = currentDivision === div.id && view === 'dashboard';
              return (
                <motion.button
                  key={div.id}
                  variants={listItemVariants}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setCurrentDivision(div.id);
                    setView('dashboard');
                  }}
                  className={`group w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all border border-transparent ${
                    isActive 
                      ? 'text-blue-400 bg-blue-500/10 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.08)] pl-3.5' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`transition-all duration-300 shrink-0 ${isActive ? 'scale-110 text-blue-400' : 'group-hover:scale-110 group-hover:text-blue-400'}`}>
                      {div.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest font-rajdhani truncate">{div.name.replace('NVK ', '')}</span>
                  </div>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6] shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </section>
      </nav>

      {/* User Info & Tier Footer */}
      <div className="p-6 bg-black/40 border-t border-white/5 space-y-6 relative">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-[#0e101f] flex items-center justify-center font-bold font-rajdhani border border-white/10 text-white text-sm shadow-md">
              NR
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-[#07080f] rounded-full shadow-[0_0_8px_#10b981]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-black truncate uppercase tracking-widest text-slate-100">Nevik Rountree</div>
            <div className="text-[8px] font-mono text-slate-600 truncate uppercase tracking-widest mt-0.5">Sovereign / Architect</div>
          </div>
        </div>
        
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`group px-4 py-3 rounded-2xl border flex items-center justify-between transition-all duration-500 cursor-pointer ${
            currentTier === 'core' ? 'bg-slate-500/5 border-slate-500/10 hover:border-slate-500/25' : 
            currentTier === 'architect' ? 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/45' : 
            'bg-purple-500/10 border-purple-500/20 hover:border-purple-500/45 shadow-[0_10px_30px_rgba(168,85,247,0.05)]'
          }`}
        >
          <div className="flex items-center gap-3">
            <Zap size={12} className={`${activeTier.color.split(' ')[0]} animate-pulse`} />
            <div className="flex flex-col">
              <span className={`text-[9px] font-black uppercase tracking-widest ${activeTier.color.split(' ')[0]}`}>{activeTier.name}</span>
              <span className="text-[8px] font-mono text-slate-600 uppercase tracking-tighter opacity-50">Node: Synchronized</span>
            </div>
          </div>
          <ChevronRight size={12} className="text-slate-700 group-hover:text-slate-400 transition-colors" />
        </motion.div>
      </div>
    </div>
  );
};

export default Sidebar;
