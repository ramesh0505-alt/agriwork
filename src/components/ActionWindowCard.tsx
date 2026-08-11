import React, { useState } from 'react';
import { Clock, ShieldAlert, CheckCircle, RefreshCw } from 'lucide-react';
import type { DecisionResult, Language } from '../types';

interface ActionWindowCardProps {
  currentLang: Language;
  decision: DecisionResult;
}

export const ActionWindowCard: React.FC<ActionWindowCardProps> = ({ decision }) => {
  const [isRescanning, setIsRescanning] = useState(false);

  const statusConfig = {
    ACT: {
      bg: 'bg-[#267044] text-white border-[#164B32]',
      badge: 'ACT NOW — CONDITIONS OPTIMAL',
      icon: CheckCircle,
    },
    WAIT: {
      bg: 'bg-[#A76B24] text-white border-[#A76B24]',
      badge: 'WAIT — UNFAVORABLE SPRAY WINDOW',
      icon: Clock,
    },
    MONITOR: {
      bg: 'bg-[#77796F] text-white border-[#77796F]',
      badge: 'MONITOR — LOW SEVERITY / AMBIGUOUS SIGNAL',
      icon: ShieldAlert,
    },
  };

  const currentStatus = statusConfig[decision.status];
  const IconComponent = currentStatus.icon;

  const handleSimulateRescan = () => {
    setIsRescanning(true);
    setTimeout(() => setIsRescanning(false), 900);
  };

  return (
    <div className={`rounded-3xl p-6 sm:p-8 shadow-2xl border ${currentStatus.bg} transition-all duration-300 relative overflow-hidden`}>
      
      {/* Background Micro Mesh Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        
        {/* Top Header Status Tag */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/20 pb-4">
          <div className="flex items-center space-x-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold tracking-widest bg-white/20 border border-white/30 uppercase flex items-center space-x-1.5">
              <IconComponent className="w-4 h-4 text-white" />
              <span>{currentStatus.badge}</span>
            </span>
          </div>

          <button
            onClick={handleSimulateRescan}
            className="px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 border border-white/30 transition-all cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRescanning ? 'animate-spin' : ''}`} />
            <span>{isRescanning ? 'RE-SCANNING...' : 'SIMULATE RE-SCAN'}</span>
          </button>
        </div>

        {/* Primary Action Window Signature Typography */}
        <div>
          <span className="text-xs font-mono text-white/80 uppercase font-bold tracking-widest block mb-1">
            ACTION DECISION & TIMING WINDOW
          </span>

          <h3 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-white">
            {decision.status === 'ACT'
              ? 'APPLY TREATMENT NOW'
              : decision.status === 'WAIT'
              ? 'HOLD SPRAY / WAIT FOR WINDOW'
              : 'CONTINUE MONITORING'}
          </h3>

          <p className="text-xs sm:text-sm font-mono text-white/90 mt-3 max-w-2xl leading-relaxed">
            {decision.primaryReason}
          </p>
        </div>

        {/* SIGNATURE ANIMATION: Temporal Action Window Timeline Band */}
        <div className="p-5 rounded-2xl bg-black/25 border border-white/20 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-white/80 font-bold uppercase tracking-wider text-[11px]">
            <span>TEMPORAL WEATHER PROGRESSION</span>
            <span>36-HOUR FORECAST ENGINE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white/10 border border-white/15">
              <span className="text-[10px] text-white/70 block uppercase font-bold">NOW (Rain 75%)</span>
              <span className="font-bold text-white text-sm">UNFAVORABLE (WASHOUT RISK)</span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/30 border border-emerald-400/50">
              <span className="text-[10px] text-emerald-200 block uppercase font-bold">TOMORROW (Rain &lt; 30% • Calm Wind)</span>
              <span className="font-bold text-white text-sm">
                {decision.recommendedWindow ? `${decision.recommendedWindow.start} — ${decision.recommendedWindow.end}` : 'Favorable Window Forecast'}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
