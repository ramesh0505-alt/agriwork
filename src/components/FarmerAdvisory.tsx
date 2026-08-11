import React, { useState } from 'react';
import { Volume2, ShieldCheck, FileText } from 'lucide-react';
import type { CropDiagnosis, DecisionResult, Language } from '../types';

interface FarmerAdvisoryProps {
  currentLang: Language;
  diagnosis: CropDiagnosis;
  decision: DecisionResult;
}

export const FarmerAdvisory: React.FC<FarmerAdvisoryProps> = ({ diagnosis, decision }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleSpeechAdvisory = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const text = `Field Advisory for ${diagnosis.crop}. Probable diagnosis: ${diagnosis.disease}. Recommended action status: ${decision.status}. ${decision.primaryReason} Recommended steps: ${diagnosis.recommended_actions.join('. ')}.`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15">
      
      {/* Header & Speech Audio Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#182019]/10 gap-3">
        <div>
          <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
            FARMER ACTION PLAN / 04
          </span>
          <h2 className="font-display text-2xl font-black text-[#10251B] uppercase mt-1">
            FARMER ADVISORY & SAFE GUIDANCE
          </h2>
        </div>

        <button
          onClick={handleSpeechAdvisory}
          className={`px-4 py-2 rounded-2xl font-mono text-xs font-bold uppercase tracking-wider flex items-center space-x-2 border transition-all cursor-pointer ${
            isPlayingAudio
              ? 'bg-amber-600 text-white border-amber-700 animate-pulse'
              : 'bg-[#10251B] text-white border-[#164B32] hover:bg-[#164B32]'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{isPlayingAudio ? 'STOP VOICE ADVISORY' : 'LISTEN VOICE ADVISORY'}</span>
        </button>
      </div>

      {/* 4-Column Summary Matrix (WHAT'S HAPPENING / WHAT TO DO / WHEN / WHY) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl bg-white border border-[#182019]/10 space-y-1">
          <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WHAT'S HAPPENING</span>
          <p className="font-bold text-[#10251B] text-sm">{diagnosis.disease}</p>
          <p className="text-xs text-[#182019]/70">{diagnosis.crop}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#182019]/10 space-y-1">
          <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WHAT TO DO</span>
          <p className="font-bold text-[#10251B] text-sm">{diagnosis.treatmentCategory}</p>
          <p className="text-xs text-[#182019]/70">Apply approved foliar spray</p>
        </div>

        <div className="p-4 rounded-2xl bg-[#10251B] text-white border border-[#164B32] space-y-1">
          <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WHEN</span>
          <p className="font-bold text-[#267044] text-sm">{decision.recommendedWindow?.start || 'Tomorrow morning'}</p>
          <p className="text-xs text-[#D7D2C6]/70">Optimal clear window</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#182019]/10 space-y-1">
          <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WHY</span>
          <p className="font-bold text-[#10251B] text-sm">{decision.status === 'WAIT' ? 'High Rain Washout' : 'Dry Leaf Absorption'}</p>
          <p className="text-xs text-[#182019]/70">Max spray efficacy</p>
        </div>

      </div>

      {/* Recommended Action Steps List */}
      <div className="mt-6 space-y-3">
        <h3 className="text-xs font-mono font-bold text-[#10251B] uppercase tracking-wider flex items-center space-x-1.5">
          <FileText className="w-4 h-4 text-[#267044]" />
          <span>RECOMMENDED AGRONOMIC STEPS:</span>
        </h3>

        <div className="space-y-2">
          {diagnosis.recommended_actions.map((act, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 flex items-start space-x-3 text-xs">
              <span className="w-6 h-6 rounded-full bg-[#164B32]/10 text-[#267044] font-mono font-bold flex items-center justify-center shrink-0">
                0{idx + 1}
              </span>
              <p className="font-medium text-[#10251B] leading-relaxed pt-0.5">{act}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Agronomic Safety & Precaution Notice */}
      <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-[#A76B24]/30 text-[#A76B24] text-xs flex items-start space-x-3">
        <ShieldCheck className="w-5 h-5 text-[#A76B24] shrink-0 mt-0.5" />
        <div>
          <p className="font-bold uppercase tracking-wider font-mono mb-1">AGRONOMIC SAFETY & PRECAUTION</p>
          <p className="text-[#10251B]/90 font-medium leading-relaxed">{diagnosis.safePrecaution}</p>
        </div>
      </div>

    </div>
  );
};
