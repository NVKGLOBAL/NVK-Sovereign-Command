import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ResearchArchitect from './components/ResearchArchitect';
import MarketingBooklet from './components/MarketingBooklet';
import { ViewType, ActivityItem } from './types';
import { ACTIVITY_SAMPLES } from './constants';
import { Zap, LayoutDashboard, Terminal, BookOpenCheck, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  const [currentDivision, setCurrentDivision] = useState('global');
  const [view, setView] = useState<ViewType>('booklet');
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [currentTier, setCurrentTier] = useState('core');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Simulate real-time activity feed
  useEffect(() => {
    const interval = setInterval(() => {
      const sample = ACTIVITY_SAMPLES[Math.floor(Math.random() * ACTIVITY_SAMPLES.length)];
      const newItem: ActivityItem = {
        id: Math.random().toString(36).substr(2, 9),
        ...sample,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setActivities(prev => [newItem, ...prev].slice(0, 10));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleUpgradeTier = (tierId: string) => {
    setCurrentTier(tierId);
    const tierName = tierId.toUpperCase();
    const manifestLog: ActivityItem = {
      id: Math.random().toString(36).substr(2, 9),
      msg: `${tierName} Manifestation Protocol Synchronized`,
      type: 'global',
      val: 'STRIKE_SYNC',
      status: 'success',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setActivities(prev => [manifestLog, ...prev]);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-[#05060b] text-white selection:bg-blue-500/30 overflow-hidden font-inter">
      {/* Desktop Sidebar (Permanent) */}
      <div className="hidden lg:block w-64 h-full bg-[#0a0b14] border-r border-white/5 shrink-0">
        <Sidebar 
          currentDivision={currentDivision} 
          setCurrentDivision={(id) => {
            setCurrentDivision(id);
            setView('dashboard');
          }}
          view={view}
          setView={(v) => setView(v)}
          currentTier={currentTier}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            {/* Backdrop */}
            <motion.div 
              id="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md" 
              onClick={() => setIsSidebarOpen(false)} 
            />
            
            {/* Drawer Content */}
            <motion.div 
              id="sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute top-0 bottom-0 left-0 w-72 bg-[#0a0b14] border-r border-white/5 shadow-2xl flex flex-col h-full"
            >
              <Sidebar 
                currentDivision={currentDivision} 
                setCurrentDivision={(id) => {
                  setCurrentDivision(id);
                  setIsSidebarOpen(false);
                  setView('dashboard');
                }}
                view={view}
                setView={(v) => {
                  setView(v);
                  setIsSidebarOpen(false);
                }}
                currentTier={currentTier}
              />
              {/* Mobile Close Button */}
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="absolute top-6 -right-12 bg-blue-600 p-2.5 rounded-r-xl text-white shadow-xl flex items-center justify-center transition-transform active:scale-90"
              >
                <ChevronRight size={18} className="rotate-180" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <main className="flex-1 overflow-y-auto relative custom-scrollbar bg-[radial-gradient(circle_at_50%_0%,_#111221_0%,_#05060b_80%)] flex flex-col min-h-screen">
        {/* Sleek Header */}
        <div className="sticky top-0 z-50 bg-[#05060b]/40 backdrop-blur-3xl border-b border-white/5 px-6 lg:px-12 py-5 flex justify-between items-center transition-all">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-blue-400"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
              <div className="font-rajdhani text-xl font-bold tracking-[0.15em] uppercase">
                NVK <span className="text-blue-500/80">Global</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">Active Substrate</span>
                <span className="text-[10px] font-bold text-white uppercase">{currentTier}</span>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#1a1b2e] to-[#2d3748] flex items-center justify-center border border-white/10 shadow-xl overflow-hidden group active:scale-95 transition-all">
                <span className="font-rajdhani font-bold text-sm text-blue-100">NR</span>
             </div>
          </div>
        </div>

        {/* Dynamic Atmospheric Glows */}
        <div className="fixed top-[-5%] right-[-5%] w-[50%] h-[50%] bg-blue-900/10 blur-[150px] rounded-full -z-10 pointer-events-none animate-pulse" />
        <div className="fixed bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-purple-900/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

        <div className="p-4 sm:p-6 md:p-10 lg:p-12 max-w-7xl mx-auto flex-1 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${view}-${currentDivision}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              {view === 'dashboard' ? (
                <Dashboard divisionId={currentDivision} activities={activities} setCurrentDivision={setCurrentDivision} />
              ) : view === 'research' ? (
                <ResearchArchitect />
              ) : view === 'booklet' ? (
                <MarketingBooklet 
                  setView={setView} 
                  setCurrentDivision={setCurrentDivision} 
                  currentTier={currentTier}
                  onUpgradeTier={handleUpgradeTier}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-[50vh] text-slate-600">
                  <div className="w-10 h-10 border-2 border-slate-800 border-t-blue-500 rounded-full animate-spin mb-4" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Syncing Neural Data...</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Luxury Glass Dock Nav - Visible only on mobile */}
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[80] lg:hidden">
          <div className="bg-[#0f101a]/85 backdrop-blur-3xl border border-white/10 rounded-[36px] p-2 flex items-center justify-between shadow-[0_30px_100px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
            <button 
              onClick={() => {
                setCurrentDivision('global');
                setView('dashboard');
              }}
              className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-[28px] transition-all relative ${view === 'dashboard' ? 'text-white bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {view === 'dashboard' && (
                <motion.div 
                  layoutId="activeTabIndicator" 
                  className="absolute -top-1 w-6 h-0.5 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]" 
                />
              )}
              <LayoutDashboard size={20} strokeWidth={view === 'dashboard' ? 2.5 : 2} />
              <span className="text-[8px] font-black uppercase tracking-[0.2em] font-rajdhani">Hub</span>
            </button>

            <button 
              onClick={() => setView('research')}
              className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-[28px] transition-all relative ${view === 'research' ? 'text-white bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {view === 'research' && (
                <motion.div 
                  layoutId="activeTabIndicator" 
                  className="absolute -top-1 w-6 h-0.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" 
                />
              )}
              <Terminal size={20} strokeWidth={view === 'research' ? 2.5 : 2} />
              <span className="text-[8px] font-black uppercase tracking-[0.2em] font-rajdhani">AI</span>
            </button>

            <button 
              onClick={() => setView('booklet')}
              className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-[28px] transition-all relative ${view === 'booklet' ? 'text-white bg-white/5' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {view === 'booklet' && (
                <motion.div 
                  layoutId="activeTabIndicator" 
                  className="absolute -top-1 w-6 h-0.5 bg-purple-500 rounded-full shadow-[0_0_10px_#a855f7]" 
                />
              )}
              <BookOpenCheck size={20} strokeWidth={view === 'booklet' ? 2.5 : 2} />
              <span className="text-[8px] font-black uppercase tracking-[0.2em] font-rajdhani">Stack</span>
            </button>
          </div>
        </nav>
      </main>
    </div>
  );
};

export default App;
