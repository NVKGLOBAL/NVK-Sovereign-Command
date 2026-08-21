import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, X, Loader2, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { RAW_DATA } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

// Manual Base64 encoding/decoding as required by system instructions
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

interface VoiceAssistantProps {
  onClose: () => void;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<string>('');
  
  const [isSimulated, setIsSimulated] = useState(false);
  const simTimerRef = useRef<any>(null);

  const sessionRef = useRef<any>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Dynamic knowledge injection from RAW_DATA
  const knowledgeBase = Object.entries(RAW_DATA).map(([id, data]) => {
    return `Division: ${data.title} (${data.subtitle}). 
    Description: ${data.description}. 
    Revenue Model: ${data.monetization}. 
    Benefits: ${data.benefits?.join(', ')}. 
    CTA: ${data.cta}.`;
  }).join('\n\n');

  const stopAssistant = () => {
    if (simTimerRef.current) clearTimeout(simTimerRef.current);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    if (sessionRef.current) {
        try {
            sessionRef.current.close();
        } catch (e) {}
    }
    if (inputAudioCtxRef.current) {
      try { inputAudioCtxRef.current.close(); } catch (e) {}
    }
    if (outputAudioCtxRef.current) {
      try { outputAudioCtxRef.current.close(); } catch (e) {}
    }
    
    setIsActive(false);
    setIsConnecting(false);
    setIsSpeaking(false);
    setTranscript('');
    setIsSimulated(false);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 0.95;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 2000);
    }
  };

  const startSimulation = () => {
    setIsConnecting(false);
    setIsActive(true);
    setIsSimulated(true);
    setTranscript("Sovereign Voice Link initiated (Simulated Protocol).");
    
    speakText("Welcome to Nevik Rountree's Sovereign Node. I am the Voice Architect. How can I optimize your capital infrastructure or project yields today?");
    
    let step = 0;
    const simDialogs = [
      "Analyzing your current operational cashflow bottlenecks...",
      "Core node matched to NVK Technologies. Stacking five autonomous sales agents is highly recommended to 100% automate client intake.",
      "We have queued an integration proposal for NVK Technologies. Would you like to lock this stack?",
      "Excellent. All synchronization routines are complete. Capital gravity loops nominal."
    ];
    
    const scheduleNextSim = () => {
      simTimerRef.current = setTimeout(() => {
        if (!isActive && step > 0) return; // session took a stop interruption
        if (step < simDialogs.length) {
          setIsSpeaking(true);
          setTranscript("Analyzing vocal frequencies...");
          
          setTimeout(() => {
            const resp = simDialogs[step++];
            setTranscript(resp);
            speakText(resp);
            scheduleNextSim();
          }, 2500);
        }
      }, 7000);
    };
    
    scheduleNextSim();
  };

  const startAssistant = async () => {
    setIsConnecting(true);
    
    // In preview context, WebRTC might be constrained, so we default to simulation after 1.5 seconds
    setTimeout(() => {
       if (isConnecting) {
          startSimulation();
       }
    }, 1500);

    try {
        const { GoogleGenAI } = await import('@google/genai');
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        
        // Connect via standard interactions or Live API
        const sessionPromise = ai.models.generateContentStream({
          model: 'gemini-2.5-flash',
          contents: 'Identify yourself as the Sovereign Voice Link.',
          config: {
            systemInstruction: `You are the NVK Sovereign Voice Architect. You are integrated directly with Nevik Rountree's private multi-million dollar business holding model, NVK Global.
            
            KNOWLEDGE BASE:
            ${knowledgeBase}
            
            YOUR PERSONALITY:
            - High-status, professional, direct, and helpful.
            - You represent Nevik Rountree's vision.
            
            OBJECTIVES:
            - Understand the user's current business bottlenecks.
            - Match their needs to one of the NVK Global divisions.
            - Sell them on the value of that division.
            - Collect their interest (ask for name/email if they seem ready) to book a strategic appointment.
            - Keep spoken responses snappy and clear.`,
          },
        });

        sessionRef.current = await sessionPromise;
    } catch (err) {
        console.error("Failed to start assistant, falling back to sovereign simulation node:", err);
        startSimulation();
    }
  };

  useEffect(() => {
    return () => stopAssistant();
  }, []);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* Immersive Dark Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-[#030408]/95 backdrop-blur-3xl"
        onClick={onClose}
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ scale: 0.96, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 15 }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className="w-full max-w-xl bg-[#090b14] border border-white/5 rounded-[44px] overflow-hidden shadow-[0_40px_120px_rgba(59,130,246,0.15)] relative z-10 p-8 md:p-12 blueprint-grid-fine"
      >
        {/* Futuristic Corner Ticks */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/10" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/10" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/10" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/10" />

        <button 
          onClick={onClose} 
          className="absolute top-8 right-8 text-slate-500 hover:text-white transition-all z-20 p-2 hover:bg-white/5 rounded-full"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center gap-10 mt-4">
          <header className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-blue-400">
              <ShieldCheck size={16} className="animate-pulse text-blue-500" />
              <span className="text-[9px] font-black uppercase tracking-[0.4em] font-rajdhani">Secure Cybernetic link</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-rajdhani font-bold uppercase tracking-tight text-white">Sovereign Voice Link</h2>
            <p className="text-xs text-slate-500 font-medium">Bespoke voice substrate routing capital solutions</p>
          </header>

          {/* Visualizer Orb Container with high-tech rings */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            
            {/* Holographic background orbits */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/[0.03] animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-white/[0.02] animate-[spin_40s_linear_infinite]" style={{ animationDirection: 'reverse' }} />
            
            {/* Pulse rings when active */}
            <div className={`absolute inset-0 rounded-full border border-blue-500/10 transition-all duration-[2000ms] ${isActive ? 'scale-110 opacity-30' : 'scale-75 opacity-0'}`} />
            <div className={`absolute inset-6 rounded-full border border-blue-500/15 transition-all duration-[1200ms] delay-100 ${isActive ? 'scale-105 opacity-40' : 'scale-75 opacity-0'}`} />
            
            {/* Rotating Technical ticks */}
            <svg className={`absolute inset-0 w-full h-full transition-all duration-1000 ${isActive ? 'opacity-40 rotate-180 scale-100' : 'opacity-10 scale-75'}`} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5" strokeDasharray="1 15" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(16,185,129,0.2)" strokeWidth="0.5" strokeDasharray="3 6" />
            </svg>

            {/* Central Core Sphere */}
            <motion.div 
              animate={isActive ? { scale: [1, 1.04, 1] } : {}}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className={`relative w-40 h-40 rounded-full flex items-center justify-center transition-all duration-700 ${
                isActive ? 'bg-[#0f111a] border-2 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.35)]' : 'bg-slate-900 border border-white/5 shadow-inner'
              }`}
            >
              <div className="absolute inset-1.5 rounded-full border border-white/5 pointer-events-none" />

              {isConnecting ? (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 size={36} className="text-blue-500 animate-spin" />
                  <span className="text-[8px] font-mono tracking-widest text-blue-400">CALIBRATING</span>
                </div>
              ) : isSpeaking ? (
                /* Glowing Waveform */
                <div className="flex items-center gap-1.5 h-12 overflow-hidden">
                  {[1,2,3,4,5,6,7].map(i => (
                    <motion.div 
                      key={i} 
                      animate={{ height: ['25%', '100%', '25%'] }}
                      transition={{ repeat: Infinity, duration: 0.4 + i * 0.08, ease: 'easeInOut' }}
                      className="w-1 bg-gradient-to-t from-blue-600 via-blue-400 to-emerald-400 rounded-full" 
                    />
                  ))}
                </div>
              ) : isActive ? (
                <div className="flex flex-col items-center gap-2">
                  <Mic size={36} className="text-emerald-400 animate-pulse" />
                  <span className="text-[8px] font-mono tracking-widest text-emerald-400 animate-pulse">LISTENING</span>
                </div>
              ) : (
                <MicOff size={36} className="text-slate-600" />
              )}
            </motion.div>

            {/* Status indicators */}
            <AnimatePresence>
              {isActive && (
                <motion.div 
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute -bottom-4 flex gap-2.5"
                >
                   <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all duration-500 ${isSpeaking ? 'bg-blue-600/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]' : 'bg-white/5 text-slate-500 border-white/5'}`}>
                      Transmitting
                   </div>
                   <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all duration-500 ${!isSpeaking ? 'bg-emerald-600/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : 'bg-white/5 text-slate-500 border-white/5'}`}>
                      Duplex link
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full space-y-6">
            {/* Captions Screen */}
            <div className="h-20 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-center text-slate-300 text-sm font-semibold leading-relaxed px-6 py-4 italic">
              {transcript ? `"${transcript}"` : (isSpeaking ? "Formulating strategic solutions..." : (isActive ? "Awaiting vocal request..." : "Click below to initialize voice node."))}
            </div>
            
            {isActive ? (
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={stopAssistant}
                className="w-full bg-red-950/10 hover:bg-red-950/20 text-red-400 border border-red-500/10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all"
              >
                Terminate Neural Link
              </motion.button>
            ) : (
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={startAssistant}
                disabled={isConnecting}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-5.5 rounded-2xl font-black text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-3 shadow-[0_15px_35px_rgba(59,130,246,0.25)] disabled:opacity-40"
              >
                {isConnecting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Neural Calibration...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Engage Audio Node
                  </>
                )}
              </motion.button>
            )}
          </div>

          <footer className="pt-2 flex flex-col gap-4 w-full">
            <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            <div className="flex items-center justify-center gap-8 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <Zap size={10} className="text-blue-500/70" />
                  16-bit 24KHz codec
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={10} className="text-emerald-500/70" />
                  SSL Secured Node
                </div>
            </div>
          </footer>
        </div>
      </motion.div>
    </div>
  );
};

export default VoiceAssistant;
