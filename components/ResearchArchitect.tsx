import React, { useState, useRef, useEffect } from 'react';
import { runSovereignResearch, generateStrategicPlan, runStrategicHardTruth, ResearchResult } from '../services/geminiService';
import { AgentState } from '../types';
import { 
  Send, Terminal, Search, Play, CheckCircle2, 
  Loader2, Globe, FileText, Database, BrainCircuit, 
  Sparkles, AlertTriangle, Briefcase, CornerDownRight, 
  RefreshCw, Cpu, Code, HelpCircle, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SUGGESTED_PROMPTS = [
  { label: "M&A Yield Target Strategy", text: "Analyze mid-market private equity targets at 3x SDE multiplier under NVK Global framework." },
  { label: "Solar Tax Arbitrage Deck", text: "Assess Investment Tax Credit (ITC) optimization alongside MACRS residual schedules." },
  { label: "Autonomous CRM Intake SLA", text: "Architect a 5-agent multi-channel customer acquisition loop with low latency webhook routing." }
];

const ResearchArchitect: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [deepReasoning, setDeepReasoning] = useState(true);
  const [results, setResults] = useState<ResearchResult | null>(null);
  const [strategicFeedback, setStrategicFeedback] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'research' | 'agent'>('research');
  const [agentState, setAgentState] = useState<AgentState>({
    goal: '',
    plan: [],
    logs: [],
    isExecuting: false
  });

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [agentState.logs]);

  const handleResearch = async (e: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setStrategicFeedback(null);
    setResults(null);
    addLog(`[INIT] Initializing Sovereign Research Core... Reasoning Module: ${deepReasoning ? 'ENABLED' : 'STANDARD'}`);
    
    try {
      const res = await runSovereignResearch(query, deepReasoning);
      setResults(res);
      addLog(`[SUCCESS] Synthesis complete for query: "${query.substring(0, 30)}..."`);
    } catch (err) {
      addLog(`[ERROR] Synthesis failed: ${err}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleHardTruth = async () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setResults(null);
    setStrategicFeedback(null);
    addLog("[INIT] Engaging Private Equity Hard Truth Diagnostic Core...");
    try {
      const res = await runStrategicHardTruth(query);
      setStrategicFeedback(res);
      addLog("[SUCCESS] Capital leverage diagnostic complete. Outputting report.");
    } catch (err) {
      addLog(`[ERROR] Diagnostic core failure: ${err}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectSuggested = (text: string) => {
    setQuery(text);
    addLog(`[STAGED] Suggested prompt loaded to command line buffer.`);
  };

  const startAgentLoop = async (goal: string) => {
    setAgentState(prev => ({ 
      ...prev, 
      goal, 
      isExecuting: true, 
      logs: [`[AGENT_INIT] Engaging Gemini 3 Neural Orchestrator for Goal: ${goal}`] 
    }));
    
    addLog("[PLANNING] Synthesizing multi-agent routing topology plan...");
    const initialPlan = await generateStrategicPlan(goal);
    
    setAgentState(prev => ({ 
      ...prev, 
      plan: initialPlan,
      logs: [...prev.logs, `[PLAN_READY] Strategy mapped with ${initialPlan.length} autonomous operational nodes.`]
    }));

    for (const step of initialPlan) {
      await new Promise(r => setTimeout(r, 2200));
      setAgentState(prev => {
        const updatedLogs = [...prev.logs, `[EXEC_OK] Executing node ${step.id}: ${step.action}`];
        return {
          ...prev,
          plan: prev.plan.map(p => p.id === step.id ? { ...p, status: 'completed' as const } : p),
          logs: updatedLogs
        };
      });
    }

    setAgentState(prev => ({ 
      ...prev, 
      isExecuting: false, 
      logs: [...prev.logs, "[SUCCESS] Objective solved. Sovereign network synchronized. Standing down."] 
    }));
  };

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setAgentState(prev => ({ 
      ...prev, 
      logs: [...prev.logs, `[${timestamp}] ${msg}`] 
    }));
  };

  return (
    <div className="flex flex-col gap-8 h-full max-h-[calc(100vh-8rem)] pb-32 blueprint-grid-fine">
      {/* Strategic Header */}
      <header className="border-b border-white/5 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
               <BrainCircuit className="animate-pulse" size={22} />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-rajdhani font-bold uppercase tracking-tight text-white">
                Strategic Architect Node
              </h1>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-0.5">Sovereign Decision Matrix Powered by Gemini 3.5 Pro</p>
            </div>
          </div>
        </div>
        
        {/* Toggle Switches */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Deep Reasoning Switch */}
          <div className="flex items-center gap-4 bg-white/[0.02] px-5 py-2.5 rounded-2xl border border-white/5 backdrop-blur-md">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Cpu size={12} className="text-blue-500" /> Deep Reasoning Core
            </span>
            <button 
              type="button"
              onClick={() => setDeepReasoning(!deepReasoning)}
              className={`w-12 h-6 rounded-full transition-all relative ${deepReasoning ? 'bg-blue-600 shadow-[0_0_12px_#3b82f6]' : 'bg-slate-800'}`}
            >
              <motion.div 
                layout
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white left-1" 
                style={{ x: deepReasoning ? 24 : 0 }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 flex-1 min-h-0">
        
        {/* Left Side: Input & Results */}
        <div className="lg:col-span-3 flex flex-col gap-6 min-h-0">
          
          {/* Code Window Command Bar */}
          <div className="bg-[#07080f] rounded-3xl border border-white/5 p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 bg-white/[0.02] px-6 py-2 rounded-bl-[20px] text-[8px] font-mono text-slate-600 uppercase tracking-wider">
              COMMAND_LINE_BUFFER
            </div>

            {/* Suggested Prompts Tab */}
            <div className="space-y-3 mt-2">
              <div className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Staged Scenarios</div>
              <div className="flex flex-wrap gap-2.5">
                {SUGGESTED_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectSuggested(prompt.text)}
                    className="text-[10px] font-bold bg-[#0f111a] hover:bg-blue-600/10 border border-white/5 hover:border-blue-500/30 px-3 py-2 rounded-xl text-slate-400 hover:text-blue-400 transition-all flex items-center gap-1.5"
                  >
                    <CornerDownRight size={10} />
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleResearch} className="flex flex-col gap-4 mt-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Input challenge parameter (e.g. Optimize tax asset offsets)..."
                  className="w-full bg-[#030408] border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700 font-mono text-slate-200"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSearching || !query.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-[0_10px_25px_rgba(59,130,246,0.2)]"
                >
                  {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Terminal size={16} />}
                  <span>{isSearching ? 'Analyzing...' : 'Execute Research'}</span>
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={handleHardTruth}
                  disabled={isSearching || !query.trim()}
                  className="flex-1 bg-red-950/10 hover:bg-red-950/30 text-red-400 hover:text-red-300 border border-red-500/10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all"
                >
                  <AlertTriangle size={16} />
                  <span>Hard Truth Diagnostic</span>
                </motion.button>
              </div>
            </form>
          </div>

          {/* Outputs Log / Code Monitor */}
          <div className="bg-[#07080f] p-8 rounded-[40px] border border-white/5 flex-1 overflow-y-auto min-h-[300px] relative shadow-inner custom-scrollbar">
            <div className="absolute top-4 left-6 text-[8px] font-mono text-slate-600 uppercase">TELEMETRY_LOG_DISPLAY</div>
            <div className="absolute top-4 right-6 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[8px] font-mono text-slate-600 uppercase">SYS_MON</span>
            </div>
            
            <div className="mt-6 h-full">
              <AnimatePresence mode="wait">
                {isSearching ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full gap-6 text-blue-400 py-20"
                  >
                    {/* Glowing SVG Reactor Animation */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/10 blur-xl rounded-full" />
                      <RefreshCw size={48} className="animate-spin text-blue-500 relative z-10" />
                    </div>
                    <div className="text-[11px] font-black uppercase tracking-[0.4em] animate-pulse font-rajdhani">
                      Synthesizing Grounded Insights...
                    </div>
                  </motion.div>
                ) : results ? (
                  <motion.div 
                    key="results"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 pt-4"
                  >
                    <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm space-y-4 font-sans">
                      {results.answer.split('\n').map((para, i) => {
                        if (!para.trim()) return null;
                        if (para.startsWith('##')) {
                          return <h3 key={i} className="text-lg font-rajdhani font-black text-white uppercase tracking-wider border-b border-white/5 pb-2 mt-4">{para.replace(/##/g, '')}</h3>;
                        }
                        if (para.startsWith('###')) {
                          return <h4 key={i} className="text-sm font-bold text-blue-400 uppercase tracking-widest mt-3">{para.replace(/###/g, '')}</h4>;
                        }
                        return <p key={i} className="text-slate-300">{para}</p>;
                      })}
                    </div>
                    
                    {results.sources.length > 0 && (
                      <div className="pt-8 border-t border-white/5">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-black mb-4 flex items-center gap-3">
                          <Globe size={12} className="text-blue-500" /> Evidence Substrate Base
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {results.sources.map((src, i) => (
                            <motion.a 
                              whileHover={{ scale: 1.01, border: '1px solid rgba(59,130,246,0.3)' }}
                              whileTap={{ scale: 0.99 }}
                              key={i} 
                              href={src.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs bg-[#030408] border border-white/5 p-4 rounded-xl hover:bg-blue-500/[0.02] transition-all flex items-center gap-3 group text-slate-400 hover:text-blue-400"
                            >
                              <FileText size={14} className="text-slate-500 group-hover:text-blue-500" />
                              <span className="truncate font-bold text-[10px] uppercase tracking-wider">{src.title}</span>
                            </motion.a>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : strategicFeedback ? (
                  <motion.div 
                    key="feedback"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 pt-4"
                  >
                    <div className="flex items-center gap-3 text-red-400">
                       <AlertTriangle size={20} className="animate-bounce" />
                       <h3 className="text-lg font-rajdhani font-bold uppercase tracking-wider">Strategic Operations Report</h3>
                    </div>
                    <div className="text-sm text-slate-300 bg-red-950/5 border border-red-500/10 p-6 rounded-2xl leading-relaxed font-mono">
                       {strategicFeedback.split('\n').map((para, i) => {
                         if (!para.trim()) return null;
                         return <p key={i} className="mb-3">{para}</p>;
                       })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-slate-700 py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-white/[0.01] border border-white/5 flex items-center justify-center mb-6 shadow-inner">
                      <Database size={28} className="text-slate-600 animate-pulse" />
                    </div>
                    <h3 className="text-slate-400 font-rajdhani text-xl font-bold uppercase tracking-widest mb-2">Architect Core Active</h3>
                    <p className="text-xs max-w-sm text-slate-600 leading-relaxed">Provide an operational directive, choose a staged scenario, or execute a diagnostic review to begin.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Side: Autonomous Orchestration */}
        <div className="lg:col-span-2 flex flex-col gap-6 min-h-0">
          <div className="bg-[#07080f] rounded-[40px] border border-white/5 flex-1 flex flex-col min-h-0 shadow-2xl overflow-hidden">
            <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center gap-3.5">
                 <Sparkles size={16} className="text-blue-400" />
                 <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-white">Autonomous Agent Loop</h3>
              </div>
              <div className={`w-2 h-2 rounded-full transition-colors ${agentState.isExecuting ? 'bg-blue-500 shadow-[0_0_10px_#3b82f6]' : 'bg-slate-700'} animate-pulse`} />
            </div>

            <div className="p-8 flex flex-col gap-6 flex-1 min-h-0">
              {/* Agent Plan Progress */}
              <div className="space-y-3">
                <div className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] mb-2">Operational Execution Flow</div>
                <AnimatePresence mode="wait">
                  {agentState.plan.length > 0 ? (
                    <motion.div 
                      key="plan-active"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-2.5 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar"
                    >
                      {agentState.plan.map((step) => (
                        <motion.div 
                          layout
                          key={step.id} 
                          className="flex items-start gap-3.5 p-4 rounded-xl bg-[#030408] border border-white/5 group hover:border-blue-500/20 transition-all"
                        >
                          {step.status === 'completed' ? (
                            <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5 animate-in zoom-in duration-300" />
                          ) : (
                            <div className={`w-3.5 h-3.5 rounded-full border-2 shrink-0 mt-1.5 transition-all ${agentState.isExecuting ? 'border-blue-500 animate-pulse' : 'border-slate-800'}`} />
                          )}
                          <div className="flex flex-col">
                            <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">{step.id}</span>
                            <span className={`text-xs font-bold leading-relaxed ${step.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                              {step.action}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="plan-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-slate-700 italic bg-[#030408] p-8 rounded-2xl border border-dashed border-white/5 text-center flex flex-col items-center gap-3"
                    >
                      <Briefcase size={20} className="opacity-15" />
                      Run synthesis above to formulate autonomous pipeline execution routines.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Log Shell */}
              <div className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em]">Execution Shell Logs</div>
              <div className="flex-1 bg-[#030408] rounded-2xl border border-white/5 p-5 font-mono text-[10px] overflow-y-auto flex flex-col gap-2.5 shadow-inner custom-scrollbar min-h-[140px]">
                {agentState.logs.length > 0 ? (
                  <AnimatePresence>
                    {agentState.logs.map((log, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-slate-500 flex gap-2"
                      >
                        <span className="text-blue-500 shrink-0">➜</span>
                        <span className="break-all font-medium leading-relaxed">{log}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                ) : (
                  <div className="text-slate-700 italic text-center py-6 flex flex-col items-center gap-2">
                    <Activity size={14} className="opacity-25" />
                    <span>Orchestration loop idle. Ready for directive.</span>
                  </div>
                )}
                <div ref={logsEndRef} />
              </div>

              {/* Action trigger */}
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => startAgentLoop(query || "Formulate autonomous 5-agent intake system")}
                disabled={agentState.isExecuting || (!query.trim() && !results)}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 py-4.5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all shadow-[0_12px_30px_rgba(59,130,246,0.15)] text-white"
              >
                {agentState.isExecuting ? 'Cycle Active...' : 'Deploy Sovereign Pipeline'}
              </motion.button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResearchArchitect;
