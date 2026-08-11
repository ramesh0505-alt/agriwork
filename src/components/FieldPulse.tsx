import React from 'react';
import { Sparkles, MapPin, ArrowDown, Activity, ChevronDown } from 'lucide-react';
import type { Language } from '../types';
import { FieldCanvas3D } from './FieldCanvas3D';

interface FieldPulseProps {
  currentLang: Language;
  locationName: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainProbability: number;
  onStartAnalyze: () => void;
}

export const FieldPulse: React.FC<FieldPulseProps> = ({
  locationName,
  temperature,
  humidity,
  windSpeed,
  rainProbability,
  onStartAnalyze,
}) => {

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between py-10 px-6 sm:px-10 lg:px-14 overflow-hidden bg-gradient-to-b from-[#10251B] via-[#182019] to-[#10251B] text-[#D7D2C6] rounded-3xl border border-[#164B32]/50 shadow-2xl">
      
      {/* Background Signal Geometry */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="75%" cy="50%" r="320" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="text-[#718D79]" />
          <circle cx="75%" cy="50%" r="220" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#267044]" />
        </svg>
      </div>

      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#267044]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-2 bg-[#10251B]/90 px-4 py-1.5 rounded-full border border-[#164B32]/60 shadow-sm">
          <Activity className="w-3.5 h-3.5 text-[#267044] animate-pulse" />
          <span className="text-[11px] font-mono tracking-widest text-[#718D79] uppercase font-bold">
            FIELD INTELLIGENCE / 001
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-[#D7D2C6]">
          <MapPin className="w-3.5 h-3.5 text-[#267044] shrink-0" />
          <span className="font-bold tracking-wider text-white uppercase">{locationName}</span>
        </div>
      </div>

      {/* Main Grid: Left Cinematic Typography + Right Interactive 3D WebGL Canvas */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-8">
        
        {/* Left Side Large Headline & Text */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#A76B24] font-bold bg-[#A76B24]/10 px-3.5 py-1 rounded-md border border-[#A76B24]/30 inline-block">
              Know Your Crop. Know Your Next Move.
            </span>
            
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[0.92] uppercase">
              KNOW WHAT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#718D79] via-[#267044] to-[#A76B24]">
                YOUR FIELD
              </span> <br />
              IS TELLING YOU.
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#D7D2C6]/90 font-medium leading-relaxed max-w-lg">
            Turn a leaf photo, local field conditions, and live Open-Meteo forecasts into one clear, deterministic field decision: <span className="text-[#267044] font-bold">ACT</span>, <span className="text-[#A76B24] font-bold">WAIT</span>, or <span className="text-[#77796F] font-bold">MONITOR</span>.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onStartAnalyze}
              className="px-8 py-4 rounded-2xl bg-[#267044] hover:bg-[#164B32] text-white font-mono font-bold text-xs tracking-widest uppercase flex items-center space-x-3 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>ANALYZE FIELD →</span>
            </button>

            <a
              href="#scroll-story"
              className="px-6 py-4 rounded-2xl bg-[#10251B]/80 hover:bg-[#10251B] text-[#D7D2C6] font-mono text-xs font-bold tracking-wider uppercase flex items-center space-x-2 border border-[#164B32]/60 transition-all"
            >
              <span>SEE HOW IT WORKS</span>
              <ArrowDown className="w-4 h-4 text-[#267044] animate-bounce" />
            </a>
          </div>
        </div>

        {/* Right Side Signature Interactive 3D WebGL Mesh Canvas */}
        <div className="lg:col-span-6 flex justify-center">
          <FieldCanvas3D status="WAIT" riskScore={78} />
        </div>

      </div>

      {/* Horizontal Rolling Ticker */}
      <div className="relative z-10 pt-4 border-t border-[#164B32]/40 overflow-hidden">
        <div className="animate-ticker space-x-8 text-xs font-mono text-[#D7D2C6]/80 uppercase font-bold">
          <span>FIELD SIGNAL ● ACTIVE</span>
          <span>•</span>
          <span>LOCATION 16.30° N, 80.43° E</span>
          <span>•</span>
          <span>TEMPERATURE {temperature}°C</span>
          <span>•</span>
          <span>HUMIDITY {humidity}%</span>
          <span>•</span>
          <span>RAIN PROBABILITY {rainProbability}%</span>
          <span>•</span>
          <span>WIND VELOCITY {windSpeed} KM/H</span>
          <span>•</span>
          <span>3D WEBGL TELEMETRY CORE ONLINE</span>
          <span>•</span>
          {/* Duplicate set for smooth infinite ticker wrap */}
          <span>FIELD SIGNAL ● ACTIVE</span>
          <span>•</span>
          <span>LOCATION 16.30° N, 80.43° E</span>
          <span>•</span>
          <span>TEMPERATURE {temperature}°C</span>
          <span>•</span>
          <span>HUMIDITY {humidity}%</span>
          <span>•</span>
          <span>RAIN PROBABILITY {rainProbability}%</span>
        </div>
      </div>

      {/* Scroll Inspector Cue */}
      <div className="relative z-10 text-center pt-2">
        <a href="#scroll-story" className="text-[10px] font-mono text-[#718D79] hover:text-white uppercase font-bold tracking-widest inline-flex items-center space-x-1">
          <span>SCROLL TO INSPECT 3D FIELD NARRATIVE</span>
          <ChevronDown className="w-3 h-3 animate-bounce" />
        </a>
      </div>

    </section>
  );
};
