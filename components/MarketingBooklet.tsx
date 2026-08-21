import React, { useState } from 'react';
import { NVK_DIVISIONS, RAW_DATA, PRO_TIERS } from '../constants';
import { ViewType, ProTier, DivisionData } from '../types';
import { 
  Download, Printer, Share2, ArrowRight, ShieldCheck, 
  ExternalLink, Briefcase, Loader2, Zap, Crown, 
  ChevronRight, Layers, Globe, Sparkles, Check
} from 'lucide-react';
import LeadForm from './LeadForm';
import { motion, AnimatePresence } from 'motion/react';

// Type custom buy button element for React
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-buy-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'buy-button-id': string;
        'publishable-key': string;
      };
    }
  }
}

interface MarketingBookletProps {
  setView: (view: ViewType) => void;
  setCurrentDivision: (id: string) => void;
  currentTier: string;
  onUpgradeTier: (tierId: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } }
};

const MarketingBooklet: React.FC<MarketingBookletProps> = ({ 
  setView, 
  setCurrentDivision,
  currentTier,
  onUpgradeTier
}) => {
  const [calibrating, setCalibrating] = useState<string | null>(null);
  const [activeFormDivision, setActiveFormDivision] = useState<DivisionData | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'subscription' | 'enterprise' | 'specialized'>('all');

  const handlePartnerClick = (id: string) => {
    const divData = RAW_DATA[id];
    if (divData) {
      if (divData.squeezePageUrl) {
        window.open(divData.squeezePageUrl, '_blank');
      } else {
        setActiveFormDivision(divData);
      }
    }
  };

  const handleTierCalibration = async (tier: ProTier) => {
    if (tier.id === currentTier) return;
    setCalibrating(tier.id);
    await new Promise(r => setTimeout(r, 1500));
    onUpgradeTier(tier.id);
    setCalibrating(null);
  };

  const STRIPE_BUTTONS: Record<string, string> = {
    'core': 'buy_btn_1SpIg2H2ybMd7Rgdpu4ca1m3',
    'architect': 'buy_btn_1SpIlcH2ybMd7RgdIpDeWYwx'
  };

  const STRIPE_PUB_KEY = 'pk_live_51RSozSH2ybMd7RgdIO8m7mvBAUiYUnfzKR5RCBRvLlgeQ9NACdcs2rueYTIs26ytrkr4EwRLop7JCXa1xF5sQEiV00x4MWIKD4';

  const filteredTiers = PRO_TIERS.filter(tier => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'subscription') return tier.id === 'core' || tier.id === 'architect' || tier.id === 'elite_monthly';
    if (selectedFilter === 'enterprise') return tier.id === 'sovereign' || tier.id === 'elite_onetime';
    if (selectedFilter === 'specialized') return tier.id === 'codexa';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-10 lg:gap-14 pb-36">
      {/* Lead Form Modal */}
      <AnimatePresence>
        {activeFormDivision && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-[#05060b]/95 backdrop-blur-2xl"
               onClick={() => setActiveFormDivision(null)}
             />
             <motion.div 
               initial={{ scale: 0.95, opacity: 0, y: 15 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 15 }}
               transition={{ type: 'spring', damping: 25, stiffness: 220 }}
               className="max-w-xl w-full relative z-10 text-white"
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

      {/* TOP SECTION: Instant Ascension Tier Options (Zero Scroll Requirement) */}
      <section className="relative pt-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6] animate-pulse" />
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.35em] font-rajdhani">
              Capital Stack Ascension Tiers
            </span>
            <span className="text-[9px] font-mono text-slate-600 uppercase hidden md:inline">
              [ 6 PROTOCOLS READY ]
            </span>
          </div>

          {/* Quick Filter Tabs for High-Density Browsing */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/5 self-start sm:self-auto">
            {(['all', 'subscription', 'enterprise', 'specialized'] as const).map((filterKey) => (
              <button
                key={filterKey}
                onClick={() => setSelectedFilter(filterKey)}
                className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider font-rajdhani transition-all ${
                  selectedFilter === filterKey
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
                }`}
              >
                {filterKey === 'all' ? 'All Tiers' : filterKey}
              </button>
            ))}
          </div>
        </div>

        {/* Compact, High-Density Options Grid - Visible immediately without scrolling */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {filteredTiers.map((tier) => {
            const isCurrentlyActive = currentTier === tier.id;
            return (
              <motion.div 
                key={tier.id} 
                variants={itemVariants}
                whileHover={{ y: -3 }}
                className={`p-6 rounded-[28px] border transition-all duration-300 flex flex-col justify-between relative group overflow-hidden ${
                  isCurrentlyActive 
                    ? 'bg-emerald-500/[0.05] border-emerald-500/50 shadow-[0_20px_50px_rgba(16,185,129,0.12)] ring-1 ring-emerald-500/30' 
                    : tier.isCore 
                    ? 'bg-[#0b0f20]/90 border-blue-500/30 hover:border-blue-500/60 shadow-[0_15px_40px_rgba(59,130,246,0.1)]' 
                    : tier.id === 'elite_monthly'
                    ? 'bg-[#120f09]/80 border-amber-500/20 hover:border-amber-500/40'
                    : tier.id === 'elite_onetime'
                    ? 'bg-[#150a0f]/80 border-rose-500/20 hover:border-rose-500/40'
                    : tier.id === 'codexa'
                    ? 'bg-[#091318]/80 border-cyan-500/20 hover:border-cyan-500/40'
                    : 'bg-[#0a0c16]/80 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Active Badge */}
                {isCurrentlyActive && (
                  <div className="absolute top-0 right-0 bg-emerald-500 text-black text-[9px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                    <Crown size={11} fill="currentColor" /> Active
                  </div>
                )}

                {/* Card Header & Pricing */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] font-rajdhani ${tier.color.split(' ')[0]}`}>
                      {tier.name}
                    </span>
                    {tier.isCore && (
                      <span className="text-[8px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-md">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl lg:text-4xl font-rajdhani font-bold text-white tracking-tight">
                      {tier.price}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 font-medium leading-relaxed mb-4 line-clamp-2 min-h-[32px]">
                    {tier.description}
                  </p>

                  <div className="h-px bg-white/5 w-full mb-3.5" />

                  {/* Features List */}
                  <ul className="text-xs text-slate-300 flex flex-col gap-2 mb-5">
                    {tier.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <Check size={12} className={`shrink-0 ${
                          isCurrentlyActive ? 'text-emerald-400' :
                          tier.id === 'elite_monthly' ? 'text-amber-400' :
                          tier.id === 'elite_onetime' ? 'text-rose-400' :
                          tier.id === 'codexa' ? 'text-cyan-400' :
                          'text-blue-400'
                        }`} />
                        <span className="leading-tight text-[11px] text-slate-300 truncate">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action Button */}
                <div className="pt-2">
                  {STRIPE_BUTTONS[tier.id] ? (
                    <div className="flex justify-center w-full">
                      <stripe-buy-button
                        buy-button-id={STRIPE_BUTTONS[tier.id]}
                        publishable-key={STRIPE_PUB_KEY}
                      ></stripe-buy-button>
                    </div>
                  ) : tier.paymentLink ? (
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => window.open(tier.paymentLink, '_blank')}
                      className={`w-full py-3.5 px-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.25em] flex items-center justify-center gap-2 transition-all text-white shadow-lg ${
                        tier.id === 'elite_monthly' ? 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400' :
                        tier.id === 'elite_onetime' ? 'bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400' :
                        'bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400'
                      }`}
                    >
                      <span>Deploy {tier.id === 'codexa' ? 'ΔΘ Codexa' : 'Access'}</span>
                      <ExternalLink size={12} />
                    </motion.button>
                  ) : (
                    <motion.button 
                      whileHover={isCurrentlyActive ? {} : { scale: 1.02 }}
                      whileTap={isCurrentlyActive ? {} : { scale: 0.98 }}
                      onClick={() => handleTierCalibration(tier)}
                      disabled={isCurrentlyActive || calibrating !== null}
                      className={`w-full py-3.5 px-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.25em] flex items-center justify-center gap-2 transition-all ${
                        isCurrentlyActive 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 cursor-default' 
                          : calibrating === tier.id
                          ? 'bg-blue-600/40 text-white cursor-wait'
                          : tier.isCore 
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_10px_25px_rgba(59,130,246,0.35)]' 
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                      }`}
                    >
                      {calibrating === tier.id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : isCurrentlyActive ? (
                        'Active Node'
                      ) : (
                        <>
                          <span>Select Protocol</span>
                          <ChevronRight size={14} />
                        </>
                      )}
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Deep Ecosystem Catalog */}
      <section className="flex flex-col gap-8 pt-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-white/5">
           <div className="flex items-center gap-3 text-emerald-400">
             <Layers size={18} />
             <span className="text-[10px] font-black uppercase tracking-[0.35em] font-rajdhani">Operational Divisions Catalog</span>
           </div>
           <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
             Cross-Division Sovereign Matrix
           </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {Object.entries(RAW_DATA).filter(([id]) => id !== 'global').map(([id, details]) => {
            const divIcon = NVK_DIVISIONS.find(d => d.id === id)?.icon || <Globe size={18} />;
            
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
                key={id} 
                className={`group bg-[#090b14] border rounded-[36px] overflow-hidden transition-all flex flex-col hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)] ${
                  details.layer === 'revenue_engine' ? 'border-blue-500/10 hover:border-blue-500/40' :
                  details.layer === 'expansion_node' ? 'border-emerald-500/10 hover:border-emerald-500/40' :
                  'border-purple-500/10 hover:border-purple-500/40'
                }`}
              >
                <div className="p-8 md:p-10 flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-opacity-5 border flex items-center justify-center group-hover:scale-105 transition-transform shadow-inner ${
                      details.layer === 'revenue_engine' ? 'bg-blue-500 border-blue-500/20 text-blue-400' :
                      details.layer === 'expansion_node' ? 'bg-emerald-500 border-emerald-500/20 text-emerald-400' :
                      'bg-purple-500 border-purple-500/20 text-purple-400'
                    }`}>
                      {divIcon}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-[9px] font-mono font-bold text-slate-600 uppercase tracking-widest">NVK_NODE_{id.toUpperCase()}</div>
                      <div className={`px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                        details.layer === 'revenue_engine' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                        details.layer === 'expansion_node' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        {details.layer.replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-rajdhani font-bold mb-1.5 uppercase tracking-tight text-white">{details.title}</h3>
                  <p className={`text-[9px] font-black uppercase tracking-[0.25em] mb-6 ${
                    details.layer === 'revenue_engine' ? 'text-blue-400' :
                    details.layer === 'expansion_node' ? 'text-emerald-400' :
                    'text-purple-400'
                  }`}>{details.subtitle}</p>
                  
                  <div className="space-y-6 mb-8">
                     <div className="space-y-2">
                       <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                          <ArrowRight size={11} className="text-blue-400" /> Strategic Directive
                       </div>
                       <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium italic pl-4 border-l border-white/10">{details.description}</p>
                     </div>

                     <div className="space-y-2">
                       <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                          <ArrowRight size={11} className="text-blue-400" /> Monetization Model
                       </div>
                       <p className="text-xs md:text-sm text-emerald-400 font-bold tracking-tight pl-4">{details.monetization || "Sovereign Allocation"}</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setCurrentDivision(id);
                        setView('dashboard');
                      }}
                      className="bg-blue-600 hover:bg-blue-500 text-white border border-blue-500/30 py-3.5 px-3 rounded-2xl font-black text-[9px] uppercase tracking-[0.25em] flex items-center justify-center gap-2 transition-all"
                    >
                      <Layers size={13} />
                      View Live Node
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePartnerClick(id)}
                      className="bg-white/5 hover:bg-white text-slate-300 hover:text-black border border-white/10 py-3.5 px-3 rounded-2xl font-black text-[9px] uppercase tracking-[0.25em] flex items-center justify-center gap-2 transition-all"
                    >
                      <Briefcase size={13} />
                      SOP Intake
                      <ExternalLink size={11} className="opacity-40" />
                    </motion.button>
                  </div>
                </div>

                <div className="px-8 py-5 bg-black/40 border-t border-white/5 flex justify-between items-center backdrop-blur-md">
                   <div className="flex gap-8">
                      {details.kpis.slice(0, 2).map((kpi, i) => (
                        <div key={i} className="space-y-0.5">
                          <div className="text-[8px] text-slate-500 uppercase font-bold tracking-wider">{kpi.label}</div>
                          <div className="text-sm font-rajdhani font-bold text-white">{kpi.value}</div>
                        </div>
                      ))}
                   </div>
                   <button 
                     onClick={() => handlePartnerClick(id)}
                     className="text-slate-500 hover:text-blue-400 transition-all p-2 rounded-xl hover:bg-white/5"
                     title="Share Node"
                   >
                     <Share2 size={16} />
                   </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM SECTION: Cinematic Capital Stack Header & Protocol Exporter (Moved to Bottom as Requested) */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-6 p-8 md:p-12 rounded-[36px] bg-gradient-to-br from-[#0a0b18] via-[#07080f] to-[#04050a] border border-white/10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-600/10 blur-[100px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6]" />
              <div className="flex items-center gap-2 text-blue-400">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] font-rajdhani">Global Substrate Protocol</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-rajdhani font-bold uppercase leading-none tracking-tight text-white">
              Capital <span className="text-blue-500/30 italic">Stack</span>
            </h2>

            <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed max-w-2xl">
              Ascend the NVK monetization ladder. From autonomous standard nodes to bespoke sovereign financial infrastructure and private equity aggregation.
            </p>
          </div>
          
          <div className="flex flex-wrap sm:flex-nowrap gap-3 w-full lg:w-auto">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.print()}
              className="flex-1 sm:flex-none bg-white/5 hover:bg-white/10 px-6 py-4 rounded-2xl border border-white/10 transition-all text-slate-300 backdrop-blur-md flex items-center justify-center gap-2 text-xs font-rajdhani font-bold uppercase tracking-wider"
            >
              <Printer size={16} />
              Print
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handlePartnerClick('acquisitions')}
              className="flex-[2] sm:flex-none bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 transition-all shadow-[0_15px_30px_rgba(59,130,246,0.3)]"
            >
              <Download size={16} />
              Export Protocol PDF
            </motion.button>
          </div>
        </div>

        {/* Final M&A Callout */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400 text-center sm:text-left">
            Need customized institutional underwriting or multi-entity holding structure?
          </div>
          <button 
            onClick={() => handlePartnerClick('acquisitions')}
            className="text-xs font-rajdhani font-bold text-blue-400 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <span>Request Strategic M&A Review</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </motion.section>
    </div>
  );
};

export default MarketingBooklet;
