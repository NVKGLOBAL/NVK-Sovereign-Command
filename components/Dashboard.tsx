import React, { useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { RAW_DATA, BRAND_THESIS, NVK_DIVISIONS } from '../constants';
import { ActivityItem, DivisionData, DivisionLayer } from '../types';
import { 
  ArrowUpRight, Zap, TrendingUp, Target, Activity, 
  ShieldCheck, DollarSign, Briefcase, MessageSquare, 
  ChevronRight, Layers, Network, Sparkles, Database,
  CornerDownRight, ArrowRight, ShieldAlert, CheckCircle2,
  Workflow, Cpu, BookOpenCheck, Flame
} from 'lucide-react';
import LeadForm from './LeadForm';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  divisionId: string;
  activities: ActivityItem[];
  setCurrentDivision?: (id: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring' as const, stiffness: 260, damping: 25 } 
  }
};

const Dashboard: React.FC<DashboardProps> = ({ divisionId, activities, setCurrentDivision }) => {
  const [activeFormDivision, setActiveFormDivision] = useState<DivisionData | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const isGlobal = divisionId === 'global';
  const data: DivisionData = RAW_DATA[divisionId] || RAW_DATA['global'];

  const chartData = data.labels.map((label, i) => ({
    name: label,
    value: data.chartData[i]
  }));

  const getIcon = (type: string) => {
    switch (type) {
      case 'finance': return <DollarSign size={14} className="text-emerald-400" />;
      case 'global': return <ShieldCheck size={14} className="text-blue-400" />;
      case 'solar': return <Zap size={14} className="text-amber-400" />;
      default: return <Activity size={14} className="text-blue-400" />;
    }
  };

  const getLayerLabel = (layer: DivisionLayer) => {
    switch (layer) {
      case 'revenue_engine': return { name: 'Layer 1: Cashflow Engine', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' };
      case 'expansion_node': return { name: 'Layer 2: Expansion & Audience Node', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' };
      case 'asset_play': return { name: 'Layer 3: Sovereign Asset & Equity', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' };
      default: return { name: 'Sovereign Substrate', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' };
    }
  };

  const layerInfo = getLayerLabel(data.layer);

  // Filter activities for current division if not global
  const filteredActivities = isGlobal 
    ? activities 
    : activities.filter(a => a.type === divisionId || a.type === 'global');

  const LayerHeader = ({ type, label, icon: Icon }: { type: DivisionLayer, label: string, icon: any }) => (
    <div className="flex items-center gap-3 mb-6">
       <div className={`p-2 rounded-xl bg-opacity-10 border border-opacity-20 ${
         type === 'revenue_engine' ? 'bg-blue-500 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]' :
         type === 'expansion_node' ? 'bg-emerald-500 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]' :
         'bg-purple-500 border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
       }`}>
         <Icon size={16} />
       </div>
       <div className="flex flex-col">
         <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-white font-rajdhani">{label}</h3>
         <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Sovereign Layer Operational</span>
       </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-10 lg:gap-14 pb-32 blueprint-grid-fine">
      {/* Brand Thesis & Header */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative group border border-white/5 bg-[#07080f]/75 p-8 md:p-12 rounded-[32px] overflow-hidden shadow-2xl backdrop-blur-xl"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute inset-0 bg-blue-600/5 blur-[120px] -z-10 group-hover:bg-blue-600/10 transition-all duration-700" />
        
        {/* Subtle Decorative Crosshairs */}
        <div className="absolute top-4 left-4 text-[10px] text-slate-700 font-mono select-none">✦ NODE_{data.id.toUpperCase()}_SYS</div>
        <div className="absolute top-4 right-4 text-[10px] text-emerald-500/80 font-mono select-none flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          [ SYNCHRONIZED ]
        </div>

        <div className="flex flex-col gap-6 pt-4">
          {!isGlobal && (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <motion.button 
                whileHover={{ scale: 1.02, x: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentDivision && setCurrentDivision('global')}
                className="self-start flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all"
              >
                <ChevronRight size={12} className="rotate-180 text-blue-500" />
                Back to Global Command Hub
              </motion.button>

              {/* Division Layer Tag */}
              <div className={`px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest font-mono ${layerInfo.color}`}>
                {layerInfo.name}
              </div>
            </div>
          )}
          
          <div className="flex items-center gap-3 text-blue-400">
             <ShieldCheck size={20} className="animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.4em] font-rajdhani">
               {isGlobal ? "Strategic Command Nerve Center" : `${data.subtitle}`}
             </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-rajdhani font-bold uppercase tracking-tight leading-[0.9] text-white">
            {isGlobal ? "NVK" : (data.title.startsWith('NVK ') ? data.title.replace('NVK ', '') : data.title)}{" "}
            <span className="text-blue-500/30 italic font-medium">
              {isGlobal ? "Global" : "Substrate"}
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 font-medium leading-relaxed max-w-4xl italic border-l-2 border-blue-500/30 pl-6 py-1">
            "{isGlobal ? BRAND_THESIS : data.description}"
          </p>

          {data.monetization && (
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-400">
              <span className="text-[9px] font-mono uppercase tracking-widest text-slate-600">Monetization:</span>
              <span className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-medium text-[11px]">
                {data.monetization}
              </span>
            </div>
          )}
        </div>
      </motion.section>

      {/* Interactive Capital Flow Topology Map (Only on Global view) */}
      {isGlobal && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative border border-white/5 bg-[#07080f]/85 p-8 rounded-[40px] overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-6 opacity-40 group-hover:opacity-100 transition-opacity">
            <Sparkles size={16} className="text-emerald-400 animate-pulse" />
          </div>
          <div className="absolute top-6 left-8 flex items-center gap-3">
            <Network size={18} className="text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] font-rajdhani text-white">Neural Capital Substrate Topology</span>
          </div>

          {/* Topology Canvas Container */}
          <div className="mt-12 mb-4 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
            {/* Layer 1 Node Column */}
            <div className="flex flex-col gap-4 relative">
              <div className="text-[9px] font-black text-blue-400 uppercase tracking-[0.25em] mb-2 px-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Layer 1: Cashflow Substrate
              </div>
              
              {['technologies', 'solar', 'finance', 'atm'].map((id) => {
                const div = RAW_DATA[id];
                if (!div) return null;
                const active = hoveredNode === id;
                return (
                  <motion.div
                    key={id}
                    onMouseEnter={() => setHoveredNode(id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => setCurrentDivision && setCurrentDivision(id)}
                    whileHover={{ x: 6, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`bg-[#0c0d17] p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                      active ? 'border-blue-500 bg-blue-500/[0.03] shadow-[0_0_20px_rgba(59,130,246,0.15)]' : 'border-white/5'
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-60" />
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[8px] font-mono text-blue-400 uppercase tracking-widest">{div.subtitle}</span>
                        <h4 className="text-sm font-bold text-white mt-1">{div.title}</h4>
                      </div>
                      <ArrowUpRight size={14} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div className="flex items-center gap-3 mt-4 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                      <DollarSign size={10} className="text-blue-500" />
                      <span>{div.monetization?.split('+')[0] || "Revenue Substrate"}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Layer 2 Node Column */}
            <div className="flex flex-col gap-4 relative">
              <div className="text-[9px] font-black text-emerald-400 uppercase tracking-[0.25em] mb-2 px-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Layer 2: Expansion & Audience
              </div>

              {['web', 'youtube', 'ecommerce', 'clothing', 'life'].map((id) => {
                const div = RAW_DATA[id];
                if (!div) return null;
                const active = hoveredNode === id;
                return (
                  <motion.div
                    key={id}
                    onMouseEnter={() => setHoveredNode(id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => setCurrentDivision && setCurrentDivision(id)}
                    whileHover={{ x: 6, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`bg-[#0c0d17] p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                      active ? 'border-emerald-500 bg-emerald-500/[0.03] shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'border-white/5 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 opacity-60" />
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">{div.subtitle}</span>
                        <h4 className="text-sm font-bold text-white mt-1">{div.title}</h4>
                      </div>
                      <ArrowUpRight size={14} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                    </div>
                    <div className="flex items-center gap-3 mt-4 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                      <TrendingUp size={10} className="text-emerald-500" />
                      <span>{div.monetization?.split('+')[0] || "Audience Multiplier"}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Layer 3 Node Column */}
            <div className="flex flex-col gap-4 relative">
              <div className="text-[9px] font-black text-purple-400 uppercase tracking-[0.25em] mb-2 px-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                Layer 3: Sovereign Asset & Equity
              </div>

              {['acquisitions', 'records', 'publishing', 'crypto', 'automotive'].map((id) => {
                const div = RAW_DATA[id];
                if (!div) return null;
                const active = hoveredNode === id;
                return (
                  <motion.div
                    key={id}
                    onMouseEnter={() => setHoveredNode(id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => setCurrentDivision && setCurrentDivision(id)}
                    whileHover={{ x: 6, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`bg-[#0c0d17] p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                      active ? 'border-purple-500 bg-purple-500/[0.03] shadow-[0_0_20px_rgba(168,85,247,0.15)]' : 'border-white/5 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-purple-500 opacity-60" />
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[8px] font-mono text-purple-400 uppercase tracking-widest">{div.subtitle}</span>
                        <h4 className="text-sm font-bold text-white mt-1">{div.title}</h4>
                      </div>
                      <ArrowUpRight size={14} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div className="flex items-center gap-3 mt-4 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                      <Layers size={10} className="text-purple-500" />
                      <span>{div.monetization?.split('+')[0] || "Perpetual Equity"}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>
      )}

      {/* Layered Ecosystem Hierarchy Grid (Visible on Global) */}
      {isGlobal && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          <motion.div variants={itemVariants} className="flex flex-col bg-[#07080f]/40 border border-white/5 p-6 rounded-[28px]">
            <LayerHeader type="revenue_engine" label="Layer 1: Cashflow Engines" icon={Zap} />
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4 px-1">
              Primary technological, logistical, and lending channels driving sovereign enterprise recurring cash flow directly into active treasuries.
            </p>
            <div className="mt-auto text-[10px] font-black uppercase text-blue-500 tracking-widest px-1 flex items-center gap-2">
              <CornerDownRight size={12} />
              NVK Tech • Solar • Finance • ATM • Vending
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col bg-[#07080f]/40 border border-white/5 p-6 rounded-[28px]">
            <LayerHeader type="expansion_node" label="Layer 2: Mass Outreach & Brand" icon={Network} />
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4 px-1">
              Autonomous search engine arbitrage, high-volume educational video networks, lifestyle wellness protocols, and specialized storefronts.
            </p>
            <div className="mt-auto text-[10px] font-black uppercase text-emerald-500 tracking-widest px-1 flex items-center gap-2">
              <CornerDownRight size={12} />
              NVK Web • YouTube • Ecommerce • Clothing • Life
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col bg-[#07080f]/40 border border-white/5 p-6 rounded-[28px]">
            <LayerHeader type="asset_play" label="Layer 3: Sovereign Asset IP" icon={Briefcase} />
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4 px-1">
              Long-term equity plays, structured private equity corporate holdings, content catalogs, decentralized treasuries, and physical mobility reserves.
            </p>
            <div className="mt-auto text-[10px] font-black uppercase text-purple-500 tracking-widest px-1 flex items-center gap-2">
              <CornerDownRight size={12} />
              NVK Acquisitions • Records • Publishing • Crypto • Auto
            </div>
          </motion.div>
        </div>
      )}

      {/* Primary KPI Command Deck */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {data.kpis.map((kpi, i) => (
          <motion.div 
            key={i} 
            variants={itemVariants}
            whileHover={{ y: -4, border: '1px solid rgba(255, 255, 255, 0.15)' }}
            className="bg-[#07080f] p-8 rounded-[32px] border border-white/5 relative group overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-blue-500/40" />
            <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-blue-500/40" />
            
            <div className="text-[9px] text-slate-500 uppercase tracking-[0.2em] mb-4 font-bold flex items-center justify-between">
              <span>{kpi.label}</span>
              <span className="text-[8px] font-mono opacity-40">NOM_{i+1}</span>
            </div>
            <div className="text-3xl md:text-4xl font-rajdhani font-bold text-white tracking-tight mb-4 group-hover:text-blue-400 transition-colors">
              {kpi.value}
            </div>
            <div className={`text-[10px] font-bold flex items-center gap-2 ${kpi.isPositive ? 'text-emerald-400' : 'text-slate-500'}`}>
               <div className={`w-8 h-[1px] ${kpi.isPositive ? 'bg-emerald-400/30' : 'bg-slate-800'}`} />
               {kpi.trend}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Area: Chart & Directives */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Performance Graph & Conversion Funnel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3 bg-[#07080f] rounded-[40px] border border-white/5 p-8 md:p-10 flex flex-col gap-8 shadow-2xl relative overflow-hidden group"
        >
           <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/5 blur-[80px] -z-10 group-hover:bg-blue-500/10 transition-all duration-700" />
           
           <div className="flex justify-between items-center border-b border-white/5 pb-6">
              <div className="space-y-1">
                <h3 className="text-sm font-black uppercase tracking-[0.25em] text-white flex items-center gap-3 font-rajdhani">
                  <TrendingUp size={20} className="text-blue-500" />
                  {isGlobal ? "Ecosystem Capital Gravity Map" : `${data.title} Yield & Activity Telemetry`}
                </h3>
                <p className="text-[10px] text-slate-500 font-medium">Monthly trajectory & operational bandwidth</p>
              </div>
              <div className="flex gap-2">
                 <div className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[8px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                   <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                   Active Node
                 </div>
              </div>
           </div>
           
           <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="bar-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
                    </linearGradient>
                    <linearGradient id="active-bar-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="1" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.02)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono'}} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono'}} 
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.02)'}}
                    contentStyle={{
                      backgroundColor: '#07080f', 
                      border: '1px solid rgba(255,255,255,0.1)', 
                      borderRadius: '16px', 
                      fontSize: '11px', 
                      fontWeight: 'bold', 
                      fontFamily: 'JetBrains Mono',
                      backdropFilter: 'blur(20px)', 
                      padding: '12px 18px',
                      color: '#ffffff',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={32}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === chartData.length - 1 ? 'url(#active-bar-gradient)' : 'url(#bar-gradient)'} 
                        className="transition-all duration-700" 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>

           {/* Conversion Pipeline Funnel */}
           {data.funnel && data.funnel.length > 0 && (
             <div className="pt-4 border-t border-white/5">
               <div className="text-[9px] font-mono uppercase tracking-[0.25em] text-slate-500 mb-3">Conversion Throughput Pipeline</div>
               <div className="grid grid-cols-3 gap-3">
                 {data.funnel.map((step, idx) => (
                   <div key={idx} className="bg-white/[0.02] border border-white/5 p-3.5 rounded-2xl">
                     <div className="text-[8px] font-mono uppercase text-slate-500 tracking-wider truncate">{step.label}</div>
                     <div className="text-base font-rajdhani font-bold text-white mt-1">{step.value}</div>
                   </div>
                 ))}
               </div>
             </div>
           )}
        </motion.div>

        {/* Strategic Directives & Intake */}
        <div className="lg:col-span-2 flex flex-col gap-8">
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="bg-gradient-to-br from-[#0c0d1b] to-[#07080f] border border-white/5 rounded-[40px] p-8 md:p-10 flex flex-col gap-6 shadow-2xl relative overflow-hidden group"
           >
              <div className="absolute top-0 right-0 p-6">
                <Database size={16} className="text-slate-700" />
              </div>
              <div className="flex items-center gap-3 text-emerald-400">
                  <Target size={22} className="animate-pulse" />
                  <h4 className="text-[11px] font-black uppercase tracking-[0.4em] font-rajdhani">Strategic Value Multipliers</h4>
              </div>
              <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed italic pr-4">
                "{data.description}"
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                {data.benefits && data.benefits.map((benefit, idx) => (
                    <motion.div 
                      key={idx} 
                      whileHover={{ x: 6, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                      className="flex items-center gap-3.5 bg-white/[0.02] border border-white/5 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-300 group/item hover:border-white/10 transition-all"
                    >
                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] shrink-0" />
                       <span className="truncate">{benefit}</span>
                    </motion.div>
                ))}
              </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 15 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.4 }}
             whileHover={{ scale: 1.01, border: '1px solid rgba(59,130,246,0.3)' }}
             whileTap={{ scale: 0.99 }}
             onClick={() => setActiveFormDivision(data)}
             className="bg-[#07080f] rounded-[32px] border border-white/5 hover:bg-blue-600/[0.02] p-8 flex flex-col gap-6 group transition-all cursor-pointer shadow-2xl relative overflow-hidden"
           >
              <div className="absolute top-0 right-0 bg-blue-500/10 text-blue-400 px-6 py-2 rounded-bl-[20px] text-[8px] font-black uppercase tracking-widest font-mono">
                SECURE_SSL_INTAKE
              </div>
              
              <div className="flex items-center justify-between mt-2">
                 <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/5 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-inner border border-blue-500/15">
                       <MessageSquare size={24} />
                    </div>
                    <div>
                       <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">Initiate Communication</div>
                       <div className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">{data.cta}</div>
                    </div>
                 </div>
                 <ChevronRight className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" size={20} />
              </div>
           </motion.div>
        </div>
      </div>

      {/* Comprehensive Operations & SOP Matrix (Rendered for each division) */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-[#07080f] rounded-[40px] border border-white/5 p-8 md:p-12 shadow-2xl relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Cpu size={22} className="text-blue-400" />
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.25em] text-white font-rajdhani">
                Operational Architecture & SOP Matrix
              </h3>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">Execution governance and decision frameworks</p>
            </div>
          </div>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono text-slate-400">
            AUTONOMOUS_SOP_v3.5
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Tactical Tasks Card */}
          <div className="bg-[#0c0d18] border border-white/5 p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold font-rajdhani uppercase tracking-widest">
              <CheckCircle2 size={16} />
              Active Tactical Tasks
            </div>
            <div className="space-y-2.5">
              {data.tasks && data.tasks.map((task, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-white/[0.01] p-2.5 rounded-xl border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                  <span className="font-medium leading-snug">{task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Standard Operating Procedures Card */}
          <div className="bg-[#0c0d18] border border-white/5 p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold font-rajdhani uppercase tracking-widest">
              <BookOpenCheck size={16} />
              Decision Logic & SOPs
            </div>
            <div className="space-y-2.5">
              {data.sops && data.sops.map((sop, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-white/[0.01] p-2.5 rounded-xl border border-white/5">
                  <span className="font-mono text-[9px] text-emerald-400 bg-emerald-500/10 px-1 rounded shrink-0 mt-0.5">SOP_{idx+1}</span>
                  <span className="font-medium leading-snug">{sop}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Goals Card */}
          <div className="bg-[#0c0d18] border border-white/5 p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold font-rajdhani uppercase tracking-widest">
              <Flame size={16} />
              Roadmap Milestones
            </div>
            <div className="space-y-2.5">
              {data.goals && data.goals.map((goal, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-white/[0.01] p-2.5 rounded-xl border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span className="font-medium leading-snug">{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Execution Pipeline Card */}
          <div className="bg-[#0c0d18] border border-white/5 p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center gap-2 text-purple-400 text-xs font-bold font-rajdhani uppercase tracking-widest">
              <Workflow size={16} />
              Autonomous Execution
            </div>
            <div className="space-y-2.5">
              {data.workflows && data.workflows.map((wf, idx) => (
                <div key={idx} className="text-xs text-slate-300 bg-purple-500/5 p-3 rounded-xl border border-purple-500/15 font-mono text-[11px] leading-relaxed">
                  {wf}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feeds Into / Connected Ecosystem Nodes */}
        {data.feedsInto && data.feedsInto.length > 0 && (
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Network size={16} className="text-blue-400" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Interconnected Substrate Flow:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {data.feedsInto.map((connectedId) => {
                const target = RAW_DATA[connectedId];
                if (!target) return null;
                return (
                  <motion.button
                    key={connectedId}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentDivision && setCurrentDivision(connectedId)}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-xs font-rajdhani font-bold text-blue-300 uppercase tracking-wider transition-all"
                  >
                    <span>{target.title}</span>
                    <ArrowRight size={12} />
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </motion.section>

      {/* Sovereign Activity Telemetry Feed */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-[#07080f] rounded-[48px] border border-white/5 overflow-hidden shadow-2xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="px-8 md:px-12 py-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-white/[0.01]">
          <div className="flex items-center gap-5">
             <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Activity size={20} className="text-blue-400 animate-pulse" />
             </div>
             <div className="space-y-1">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white font-rajdhani">
                  {isGlobal ? "Sovereign Substrate Ledger" : `${data.title} Telemetry Stream`}
                </h3>
                <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Live signal verification & node health telemetry</p>
             </div>
          </div>
          <button className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all border border-white/15 px-5 py-2.5 rounded-xl hover:bg-white/5">
            Export Audit Logs
          </button>
        </div>
        
        <div className="max-h-[400px] overflow-y-auto custom-scrollbar divide-y divide-white/[0.02]">
          <AnimatePresence>
            {filteredActivities.length > 0 ? (
              filteredActivities.map((item) => (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="px-8 md:px-12 py-5 flex items-center gap-6 hover:bg-white/[0.01] transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border transition-all group-hover:scale-105 shadow-inner ${
                    item.type === 'global' ? 'bg-blue-400/5 text-blue-400 border-blue-400/10' : 
                    item.type === 'solar' ? 'bg-yellow-400/5 text-yellow-400 border-yellow-400/10' :
                    item.type === 'finance' ? 'bg-emerald-400/5 text-emerald-400 border-emerald-400/10' :
                    'bg-slate-800/20 text-slate-400 border-slate-700/20'
                  }`}>
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[8px] font-mono text-slate-600 uppercase tracking-widest mb-0.5">NODE_LOG_{item.type.toUpperCase()}</div>
                    <div className="text-xs md:text-sm font-bold text-slate-200 truncate group-hover:text-white transition-colors">{item.msg}</div>
                  </div>
                  <div className="text-right shrink-0 space-y-0.5">
                    <div className="text-sm font-rajdhani font-bold text-blue-400">{item.val}</div>
                    <div className="text-[8px] font-mono text-slate-600 uppercase">{item.timestamp}</div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-16 flex flex-col items-center justify-center text-slate-600">
                <ShieldAlert size={28} className="opacity-30 mb-3" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Telemetry Connection Active & Nominal</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Render Lead Form Dialog with beautiful overlay */}
      <AnimatePresence>
        {activeFormDivision && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-[#030408]/95 backdrop-blur-2xl"
               onClick={() => setActiveFormDivision(null)}
             />
             <motion.div 
               initial={{ scale: 0.95, opacity: 0, y: 15 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 15 }}
               transition={{ type: 'spring', damping: 25, stiffness: 220 }}
               className="max-w-xl w-full text-white relative z-10"
             >
               <LeadForm 
                 division={activeFormDivision} 
                 onClose={() => setActiveFormDivision(null)} 
                 onSubmitSuccess={() => setActiveFormDivision(null)} 
               />
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
