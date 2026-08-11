import React, { useState, useEffect } from 'react';
import { AlertTriangle, RefreshCw, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import type { CropDiagnosis, Language, VisibleSymptom } from '../types';
import { translations } from '../services/translations';

interface DiagnosisResultCardProps {
  currentLang: Language;
  diagnosis: CropDiagnosis;
  imageSrc: string;
  onRetakePhoto: () => void;
}

export const DiagnosisResultCard: React.FC<DiagnosisResultCardProps> = ({
  currentLang,
  diagnosis,
  imageSrc,
  onRetakePhoto,
}) => {
  const t = translations[currentLang];
  const [selectedSymptom, setSelectedSymptom] = useState<VisibleSymptom | null>(
    diagnosis.symptoms[0] || null
  );
  const [imageError, setImageError] = useState(false);

  // Confidence Count-up Interpolation
  const [confidenceCount, setConfidenceCount] = useState(0);
  const targetConfidence = Math.round(diagnosis.confidence * 100);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const interval = 20;
    const step = (targetConfidence / (duration / interval));

    const timer = setInterval(() => {
      start += step;
      if (start >= targetConfidence) {
        setConfidenceCount(targetConfidence);
        clearInterval(timer);
      } else {
        setConfidenceCount(Math.floor(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [targetConfidence]);

  const isLowConfidence = diagnosis.confidence < 0.70;

  const severityColors = {
    low: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    moderate: 'bg-amber-100 text-amber-900 border-amber-300',
    high: 'bg-orange-100 text-orange-900 border-orange-300',
    severe: 'bg-red-100 text-red-900 border-red-300',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15"
    >
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#182019]/10 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
              AI PATHOLOGY FINDINGS / 02
            </span>
          </div>
          <h2 className="font-display text-2xl font-black text-[#10251B] uppercase mt-1">
            EXPLAINABLE SYMPTOMS & DIAGNOSIS
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase border ${severityColors[diagnosis.severity]}`}>
            Severity: {diagnosis.severity}
          </span>
        </div>
      </div>

      {/* Low Confidence Warning Guard */}
      {isLowConfidence && (
        <div className="mt-4 p-4 rounded-2xl bg-amber-50 border border-[#A76B24]/40 text-[#A76B24] text-xs flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-[#A76B24] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold mb-1">{t.lowConfidenceWarning}</p>
            <button
              onClick={onRetakePhoto}
              className="mt-1.5 px-3.5 py-1.5 bg-[#A76B24] text-white font-mono text-xs font-bold uppercase rounded-xl flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.retakePhoto}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Image-Led Hero Composition */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* LEFT: Dominant Leaf Signal Image & Symptom Marker Overlay */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#10251B] border-2 border-[#164B32]/30 min-h-[300px] max-h-[360px] flex items-center justify-center shadow-lg group">
          {imageError ? (
            <div className="p-8 text-center space-y-2">
              <ImageIcon className="w-10 h-10 text-[#A76B24] mx-auto" />
              <p className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                IMAGE PREVIEW UNAVAILABLE
              </p>
              <p className="text-[11px] text-[#D7D2C6]/70">Symptom pin coordinates recorded.</p>
            </div>
          ) : (
            <motion.img
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              src={imageSrc}
              alt="Diagnostic leaf signal overlay"
              onError={() => setImageError(true)}
              className="max-h-[360px] w-full object-contain p-2"
            />
          )}

          {/* Render Interactive Symptom Marker Pins */}
          {!imageError && diagnosis.symptoms.map((sym) => {
            if (sym.xPercentage === undefined || sym.yPercentage === undefined) return null;
            const isSelected = selectedSymptom?.id === sym.id;
            return (
              <motion.button
                key={sym.id}
                initial={{ scale: 0 }}
                animate={{ scale: isSelected ? 1.25 : 1 }}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedSymptom(sym)}
                style={{ top: `${sym.yPercentage}%`, left: `${sym.xPercentage}%` }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all cursor-pointer ${
                  isSelected ? 'z-20' : 'z-10 opacity-85 hover:opacity-100'
                }`}
                title={sym.name}
              >
                <span className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-mono font-bold shadow-2xl ${
                  isSelected ? 'bg-[#A76B24] text-white ring-4 ring-[#A76B24]/50 animate-pulse' : 'bg-red-600 text-white'
                }`}>
                  !
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* RIGHT: Large Headline Typography & Confidence Rating */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest">
              PROBABLE DIAGNOSIS
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-black text-[#10251B] uppercase leading-none mt-1">
              {diagnosis.disease}
            </h3>
          </div>

          <div className="flex items-center space-x-4 bg-[#10251B] p-4 rounded-2xl text-white shadow-md border border-[#164B32]">
            <div className="text-center shrink-0 pr-4 border-r border-[#164B32]">
              <span className="text-[10px] font-mono text-[#718D79] block uppercase font-bold">CONFIDENCE</span>
              <span className="font-mono text-4xl font-black text-[#D7D2C6]">{confidenceCount}%</span>
            </div>
            <p className="text-xs text-[#D7D2C6]/90 font-medium leading-relaxed">
              {diagnosis.explanation}
            </p>
          </div>

          {/* WHY THIS RESULT? 2-3 Concise Evidence Bullets */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold text-[#10251B] uppercase tracking-wider block">
              WHY THIS RESULT? (VISUAL EVIDENCE)
            </span>
            <div className="space-y-2">
              {diagnosis.symptoms.map((sym) => (
                <motion.div
                  key={sym.id}
                  whileHover={{ x: 3 }}
                  onClick={() => setSelectedSymptom(sym)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                    selectedSymptom?.id === sym.id
                      ? 'bg-[#164B32]/10 border-[#267044] font-bold shadow-xs'
                      : 'bg-white/70 border-[#182019]/10 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#267044] shrink-0" />
                    <span className="font-bold text-[#10251B]">{sym.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#182019]/70 font-medium">{sym.location}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </motion.div>
  );
};
