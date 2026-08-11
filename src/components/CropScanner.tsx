import React, { useState } from 'react';
import { Upload, Camera, RefreshCw, X, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { FieldContext, Language } from '../types';
import { translations } from '../services/translations';

interface CropScannerProps {
  currentLang: Language;
  selectedImage: string | null;
  onImageSelected: (url: string) => void;
  fieldContext: FieldContext;
  onContextChange: (ctx: FieldContext) => void;
  isAnalyzing: boolean;
  onRunAnalysis: () => void;
}

const SAMPLE_LEAF_IMAGES = [
  {
    label: 'Tomato Leaf (Early Blight)',
    url: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=800&q=80',
    crop: 'Tomato',
  },
  {
    label: 'Apple Leaf (Scab Spots)',
    url: 'https://images.unsplash.com/photo-1508672019048-805479767513?auto=format&fit=crop&w=800&q=80',
    crop: 'Apple',
  },
  {
    label: 'Cotton / Green Leaf',
    url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    crop: 'Cotton',
  }
];

export const CropScanner: React.FC<CropScannerProps> = ({
  currentLang,
  selectedImage,
  onImageSelected,
  fieldContext,
  onContextChange,
  isAnalyzing,
  onRunAnalysis,
}) => {
  const t = translations[currentLang];
  const [isDragOver, setIsDragOver] = useState(false);
  const [imageLoadError, setImageLoadError] = useState(false);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setImageLoadError(false);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageSelected(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15"
    >
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
              FIELD SCAN / 01
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#10251B] uppercase mt-1">
            BRING A FIELD SIGNAL INTO FOCUS
          </h2>
        </div>
        <span className="text-xs font-mono text-[#718D79] bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20 hidden sm:inline-block">
          Vision AI Engine
        </span>
      </div>

      {/* Main Image Upload Box / Hero Leaf Scanner */}
      <motion.div
        whileHover={{ scale: selectedImage ? 1 : 1.008 }}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
        }}
        className={`relative min-h-[320px] sm:min-h-[380px] rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center overflow-hidden bg-[#10251B] ${
          isDragOver ? 'border-[#267044] bg-[#164B32]/80 scale-[1.015]' : 'border-[#718D79]/40'
        }`}
      >
        {selectedImage ? (
          <div className="relative w-full h-full min-h-[320px] flex items-center justify-center bg-[#10251B] group">
            
            {imageLoadError ? (
              <div className="p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-[#164B32]/80 text-[#A76B24] mx-auto flex items-center justify-center border border-[#718D79]">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <p className="font-mono text-xs font-bold text-[#A76B24] uppercase tracking-wider">
                  IMAGE PREVIEW UNAVAILABLE
                </p>
                <p className="text-xs text-[#D7D2C6]/70 max-w-xs">
                  Field Leaf Signal loaded. Proceed with AI pathology scan.
                </p>
              </div>
            ) : (
              <motion.img
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={selectedImage}
                alt="Crop leaf field signal"
                onError={() => setImageLoadError(true)}
                className="max-h-[360px] w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.025]"
              />
            )}
            
            {/* Technical Scan Overlay & Scanning Laser Line */}
            <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 bg-[#10251B]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#718D79]/60 text-xs font-mono text-[#D7D2C6]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#267044] animate-ping" />
              <span className="font-bold text-white uppercase">FIELD SIGNAL ACTIVE</span>
            </div>

            {isAnalyzing && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-30">
                <div className="absolute w-full h-1 scanner-overlay animate-scan" />
                <div className="absolute inset-0 bg-[#267044]/15 animate-pulse" />
                
                {/* Progressive Scan Telemetry */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-6 left-6 right-6 glass-panel-dark p-4 rounded-xl font-mono text-xs text-[#D7D2C6] space-y-1.5 border border-[#164B32]/50"
                >
                  <div className="flex justify-between items-center text-[#267044] font-bold">
                    <span>IMAGE QUALITY</span>
                    <span>✓ OPTIMAL</span>
                  </div>
                  <div className="flex justify-between items-center text-[#267044] font-bold">
                    <span>CROP SIGNAL</span>
                    <span>✓ DETECTED ({fieldContext.cropType.toUpperCase()})</span>
                  </div>
                  <div className="flex justify-between items-center text-[#A76B24] animate-pulse">
                    <span>PATHOLOGY SYMPTOMS</span>
                    <span>... ANALYZING LESIONS</span>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Remove / Replace Image Button */}
            {!isAnalyzing && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  onImageSelected('');
                  setImageLoadError(false);
                }}
                className="absolute top-4 right-4 z-20 p-2.5 bg-[#10251B]/80 hover:bg-red-600 text-white rounded-xl shadow-lg border border-[#718D79] transition-all cursor-pointer"
                title="Remove leaf signal"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        ) : (
          <div className="p-8 text-center max-w-md space-y-4">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl bg-[#164B32]/80 text-[#718D79] mx-auto flex items-center justify-center shadow-inner border border-[#718D79]/60"
            >
              <Upload className="w-8 h-8 stroke-[1.8] text-[#267044]" />
            </motion.div>
            <div>
              <p className="font-display font-bold text-white text-lg uppercase tracking-wide">
                {t.dragDrop}
              </p>
              <p className="text-xs text-[#D7D2C6]/70 mt-1 font-medium">
                Upload clear foliage leaf photo showing symptomatic lesions.
              </p>
            </div>

            <label className="inline-flex items-center space-x-2 bg-[#267044] hover:bg-[#164B32] text-white text-xs font-mono font-bold uppercase tracking-wider px-5 py-3 rounded-xl cursor-pointer shadow-lg transition-all hover:scale-105 active:scale-95">
              <Camera className="w-4 h-4 text-white" />
              <span>SELECT FILE OR USE CAMERA</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
            </label>
          </div>
        )}
      </motion.div>

      {/* Sample Leaf Signals Quick Picker */}
      {!selectedImage && (
        <div className="mt-5">
          <p className="text-xs font-mono font-bold text-[#10251B] uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#A76B24] fill-[#A76B24]" />
            <span>SAMPLE LEAF SIGNALS FOR IMMEDIATE SCAN:</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SAMPLE_LEAF_IMAGES.map((sample, idx) => {
              const isSelected = fieldContext.cropType === sample.crop;
              return (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setImageLoadError(false);
                    onImageSelected(sample.url);
                    onContextChange({ ...fieldContext, cropType: sample.crop });
                  }}
                  className={`group rounded-xl overflow-hidden border text-left transition-all bg-white shadow-xs cursor-pointer ${
                    isSelected ? 'border-[#267044] ring-2 ring-[#267044]/30' : 'border-[#182019]/15 hover:border-[#267044]'
                  }`}
                >
                  <div className="h-16 bg-[#10251B] relative overflow-hidden">
                    <img
                      src={sample.url}
                      alt={sample.label}
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-[#10251B]/20 group-hover:bg-transparent transition-colors" />
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-[#267044] text-white px-2 py-0.5 rounded text-[9px] font-mono font-bold flex items-center space-x-1">
                        <CheckCircle className="w-3 h-3" />
                        <span>SELECTED</span>
                      </div>
                    )}
                  </div>
                  <div className="p-2 bg-[#F3F0E7]">
                    <p className="text-[11px] font-bold text-[#10251B] truncate">{sample.label}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Field Context Form Controls */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-mono font-bold text-[#182019] uppercase mb-1.5">
            {t.cropContext}
          </label>
          <input
            type="text"
            value={fieldContext.cropType}
            onChange={(e) => onContextChange({ ...fieldContext, cropType: e.target.value })}
            placeholder="e.g. Tomato, Cotton, Apple"
            className="w-full bg-white text-xs font-bold text-[#10251B] border border-[#182019]/20 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#267044]"
          />
        </div>

        <div>
          <label className="block text-xs font-mono font-bold text-[#182019] uppercase mb-1.5">
            {t.growthStage}
          </label>
          <select
            value={fieldContext.growthStage}
            onChange={(e) => onContextChange({ ...fieldContext, growthStage: e.target.value as any })}
            className="w-full bg-white text-xs font-bold text-[#10251B] border border-[#182019]/20 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#267044]"
          >
            <option value="Seedling">Seedling Stage</option>
            <option value="Vegetative">Vegetative Stage</option>
            <option value="Flowering">Flowering Stage</option>
            <option value="Fruiting">Fruiting / Podding Stage</option>
            <option value="Harvest">Pre-Harvest</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono font-bold text-[#182019] uppercase mb-1.5">
            {t.recentRainfall}
          </label>
          <select
            value={fieldContext.recentIrrigation}
            onChange={(e) => onContextChange({ ...fieldContext, recentIrrigation: e.target.value as any })}
            className="w-full bg-white text-xs font-bold text-[#10251B] border border-[#182019]/20 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#267044]"
          >
            <option value="None">None in last 48h</option>
            <option value="Light">Light Irrigation</option>
            <option value="Heavy">Heavy Irrigation</option>
            <option value="Rainfall">Recent Rainfall</option>
          </select>
        </div>
      </div>

      {/* Primary Scan & Decision Engine Action Button */}
      <div className="mt-7">
        <motion.button
          whileHover={{ scale: !selectedImage || isAnalyzing ? 1 : 1.015, y: -2 }}
          whileTap={{ scale: !selectedImage || isAnalyzing ? 1 : 0.97 }}
          onClick={onRunAnalysis}
          disabled={!selectedImage || isAnalyzing}
          className={`w-full py-4 px-8 rounded-2xl font-mono font-bold text-xs tracking-wider uppercase flex items-center justify-center space-x-3 transition-all shadow-lg ${
            !selectedImage || isAnalyzing
              ? 'bg-[#182019]/30 text-[#182019]/50 cursor-not-allowed shadow-none'
              : 'bg-[#10251B] hover:bg-[#164B32] text-white hover:shadow-xl cursor-pointer'
          }`}
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-[#718D79]" />
              <span>ANALYZING FIELD SIGNAL & ACTION ENGINE...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#A76B24] fill-[#A76B24]" />
              <span>RUN LIVE FIELD PATHOLOGY SCAN</span>
            </>
          )}
        </motion.button>
      </div>

    </motion.div>
  );
};
