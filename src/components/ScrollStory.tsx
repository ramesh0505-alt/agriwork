import React from 'react';
import { Sparkles } from 'lucide-react';

interface ScrollStoryProps {
  onStartAnalyze: () => void;
}

export const ScrollStory: React.FC<ScrollStoryProps> = ({ onStartAnalyze }) => {
  return (
    <div id="scroll-story" className="space-y-16 py-8">
      
      {/* Narrative Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-[11px] font-mono font-bold text-[#267044] uppercase tracking-widest bg-[#164B32]/10 px-4 py-1.5 rounded-full border border-[#164B32]/20 inline-block">
          THE VISUAL DECISION NARRATIVE
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-black text-[#10251B] uppercase leading-tight">
          TIME CHANGES THE FIELD DECISION
        </h2>
        <p className="text-xs sm:text-sm text-[#182019]/70 font-medium leading-relaxed">
          AI diagnosis is only half the move. Weather condition movement dictates whether applying spray right now will protect your crop or wash into the soil.
        </p>
      </div>

      {/* 3-Stage Visual Story Narrative Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stage 1 */}
        <div className="glass-panel rounded-3xl p-6 border border-[#182019]/15 space-y-4 shadow-md">
          <div className="w-10 h-10 rounded-2xl bg-[#10251B] text-[#D7D2C6] font-mono text-xs font-bold flex items-center justify-center">
            01
          </div>
          <h3 className="font-display text-xl font-bold text-[#10251B] uppercase">
            PATHOLOGY DETECTED
          </h3>
          <p className="text-xs text-[#182019]/70 leading-relaxed font-medium">
            Vision AI scans crop foliage to identify early fungal lesions with spatial pin markers and diagnostic confidence levels.
          </p>
        </div>

        {/* Stage 2 */}
        <div className="glass-panel rounded-3xl p-6 border border-[#A76B24]/30 bg-[#A76B24]/5 space-y-4 shadow-md">
          <div className="w-10 h-10 rounded-2xl bg-[#A76B24] text-white font-mono text-xs font-bold flex items-center justify-center">
            02
          </div>
          <h3 className="font-display text-xl font-bold text-[#10251B] uppercase flex items-center space-x-2">
            <span>RAIN WASHOUT RISK</span>
          </h3>
          <p className="text-xs text-[#182019]/70 leading-relaxed font-medium">
            If approaching rainfall exceeds 40%, the system flags a WAIT status to prevent chemical waste and soil contamination.
          </p>
        </div>

        {/* Stage 3 */}
        <div className="glass-panel rounded-3xl p-6 border border-[#267044]/30 bg-[#164B32]/5 space-y-4 shadow-md">
          <div className="w-10 h-10 rounded-2xl bg-[#267044] text-white font-mono text-xs font-bold flex items-center justify-center">
            03
          </div>
          <h3 className="font-display text-xl font-bold text-[#10251B] uppercase">
            ACTION WINDOW OPENS
          </h3>
          <p className="text-xs text-[#182019]/70 leading-relaxed font-medium">
            The engine continuously evaluates Open-Meteo forecasts to pinpoint the exact 3 to 6-hour clear window for maximum absorption.
          </p>
        </div>

      </div>

      {/* CTA Trigger */}
      <div className="text-center pt-4">
        <button
          onClick={onStartAnalyze}
          className="px-8 py-4 rounded-2xl bg-[#267044] hover:bg-[#164B32] text-white font-mono font-bold text-xs tracking-widest uppercase inline-flex items-center space-x-3 shadow-xl hover:scale-105 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>START LIVE FIELD SCAN NOW →</span>
        </button>
      </div>

    </div>
  );
};
