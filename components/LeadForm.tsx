import React, { useState } from 'react';
import { Send, Loader2, ShieldCheck, Sparkles, X } from 'lucide-react';
import { DivisionData } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface LeadFormProps {
  division: DivisionData;
  onClose?: () => void;
  onSubmitSuccess?: () => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ division, onClose, onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    challenge: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate Manifestation to CRM
    await new Promise(r => setTimeout(r, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    if (onSubmitSuccess) {
      setTimeout(() => onSubmitSuccess(), 2000);
    }
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#151621] border border-emerald-500/30 p-10 rounded-[32px] flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-emerald-500/[0.02] -z-10" />
        <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)] border border-emerald-500/20">
          <ShieldCheck size={36} />
        </div>
        <h3 className="text-2xl font-rajdhani font-bold uppercase tracking-[0.1em] text-white mb-3">Lead Synchronized</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-[280px] font-semibold">
          Your strategic challenge has been ingested. A Sovereign Agent will manifest a response within 24 operational hours.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-[#151621] border border-[#2d3748] p-10 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col gap-8 h-full">
      {onClose && (
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full z-10">
          <X size={20} />
        </button>
      )}
      
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <header>
        <div className="flex items-center gap-2 text-blue-400 mb-2">
          <Sparkles size={16} />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] font-rajdhani">Strategic Partnership</span>
        </div>
        <h3 className="text-3xl font-rajdhani font-bold uppercase tracking-tight">{division.title}</h3>
        <p className="text-slate-500 text-[10px] uppercase font-mono mt-1.5 italic">Ingesting challenge for Sovereign Node Alpha</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Manifestor Name</label>
            <input 
              required
              type="text"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Your full name"
              className="bg-[#0b0c15] border border-[#2d3748] rounded-2xl px-5 py-4 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700 font-medium"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Operational Email</label>
            <input 
              required
              type="email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              placeholder="business@email.com"
              className="bg-[#0b0c15] border border-[#2d3748] rounded-2xl px-5 py-4 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700 font-medium"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Asset URL (Optional)</label>
          <input 
            type="url"
            value={formData.website}
            onChange={e => setFormData({...formData, website: e.target.value})}
            placeholder="https://yourbusiness.com"
            className="bg-[#0b0c15] border border-[#2d3748] rounded-2xl px-5 py-4 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700 font-medium"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest ml-1">Strategic Pain Point</label>
          <textarea 
            required
            rows={3}
            value={formData.challenge}
            onChange={e => setFormData({...formData, challenge: e.target.value})}
            placeholder="What operational bottleneck are we solving today?"
            className="bg-[#0b0c15] border border-[#2d3748] rounded-2xl px-5 py-4 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700 resize-none font-medium"
          />
        </div>

        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          disabled={isSubmitting}
          className="bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-[0_15px_30px_rgba(59,130,246,0.3)] mt-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Synchronizing Ledger...
            </>
          ) : (
            <>
              <Send size={16} />
              {division.cta}
            </>
          )}
        </motion.button>
      </form>
      
      <div className="text-[9px] text-center text-slate-600 font-mono uppercase tracking-tighter mt-2">
        By submitting, you agree to autonomous data ingestion protocols.
      </div>
    </div>
  );
};

export default LeadForm;
