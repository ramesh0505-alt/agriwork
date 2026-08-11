import React, { useState, useEffect } from 'react';
import { Shield, Languages, History, Zap, Sparkles, Box } from 'lucide-react';
import type { Language } from '../types';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenHistory: () => void;
  onSelectJudgePreset: (preset: 'tomato' | 'apple' | 'cotton') => void;
  savedCount: number;
  onNavigateView: (view: 'home' | 'analyze' | 'dashboard') => void;
  activeView: 'home' | 'analyze' | 'dashboard';
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  onOpenHistory,
  onSelectJudgePreset,
  savedCount,
  onNavigateView,
  activeView,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full glass-panel border-b border-[#182019]/10 transition-all duration-300 ${
      isScrolled ? 'h-14 bg-[#F3F0E7]/90 shadow-md backdrop-blur-md' : 'h-16 bg-[#F3F0E7]/95'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigateView('home')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#10251B] flex items-center justify-center text-[#718D79] shadow-md border border-[#164B32]/40 group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 stroke-[2.2] text-[#267044]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-black text-lg tracking-tight text-[#10251B] uppercase">
                KRISHI<span className="text-[#267044]">-SHIELD</span>
              </span>
              <span className="hidden sm:inline-flex items-center space-x-1 px-2 py-0.5 text-[9px] font-mono font-bold tracking-widest bg-[#164B32]/10 text-[#164B32] rounded-full border border-[#164B32]/20">
                <Box className="w-2.5 h-2.5" />
                <span>3D WEBGL ENGINE</span>
              </span>
            </div>
          </div>
        </div>

        {/* Center Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 font-mono text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => onNavigateView('home')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeView === 'home' ? 'bg-[#10251B] text-white shadow-xs' : 'text-[#182019]/70 hover:text-[#10251B]'
            }`}
          >
            FIELD 3D
          </button>
          <button
            onClick={() => onNavigateView('analyze')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeView === 'analyze' ? 'bg-[#10251B] text-white shadow-xs' : 'text-[#182019]/70 hover:text-[#10251B]'
            }`}
          >
            ANALYZE
          </button>
          <button
            onClick={() => onNavigateView('dashboard')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeView === 'dashboard' ? 'bg-[#10251B] text-white shadow-xs' : 'text-[#182019]/70 hover:text-[#10251B]'
            }`}
          >
            JOURNAL ({savedCount})
          </button>
        </div>

        {/* Judge Demo Quick Action Presets */}
        <div className="hidden lg:flex items-center space-x-1.5 bg-[#10251B]/5 px-3 py-1 rounded-xl border border-[#182019]/10">
          <span className="text-[10px] font-mono font-bold text-[#10251B] flex items-center space-x-1 uppercase">
            <Zap className="w-3 h-3 text-[#A76B24] fill-[#A76B24]" />
            <span>Judge Demo:</span>
          </span>
          <button
            onClick={() => onSelectJudgePreset('tomato')}
            className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-white border border-[#182019]/10 hover:bg-[#A76B24]/10 hover:border-[#A76B24] text-[#10251B] font-bold transition-all cursor-pointer"
          >
            Tomato (WAIT)
          </button>
          <button
            onClick={() => onSelectJudgePreset('apple')}
            className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-white border border-[#182019]/10 hover:bg-[#267044]/10 hover:border-[#267044] text-[#10251B] font-bold transition-all cursor-pointer"
          >
            Apple (ACT)
          </button>
          <button
            onClick={() => onSelectJudgePreset('cotton')}
            className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-white border border-[#182019]/10 hover:bg-[#77796F]/10 hover:border-[#77796F] text-[#10251B] font-bold transition-all cursor-pointer"
          >
            Cotton (MONITOR)
          </button>
        </div>

        {/* Right Section: Language + Primary CTA */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* History / Journal Drawer Toggle */}
          <button
            onClick={onOpenHistory}
            className="relative p-2 sm:px-3 sm:py-2 rounded-xl text-[#10251B] hover:bg-[#10251B]/5 border border-[#182019]/15 flex items-center space-x-2 transition-all cursor-pointer"
            title="Field Journal History"
          >
            <History className="w-4 h-4 text-[#164B32]" />
            <span className="text-xs font-mono font-bold uppercase hidden sm:inline">Journal</span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#267044] text-white font-mono text-[10px] flex items-center justify-center font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Language Selector */}
          <div className="relative flex items-center bg-white rounded-xl border border-[#182019]/15 px-2 py-1 shadow-2xs">
            <Languages className="w-3.5 h-3.5 text-[#164B32] mr-1" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs font-mono font-bold text-[#10251B] focus:outline-none cursor-pointer pr-1 py-0.5"
            >
              <option value="en">EN</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={() => onNavigateView('analyze')}
            className="px-4 py-2 rounded-xl bg-[#267044] hover:bg-[#164B32] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-md hover:scale-[1.02] transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">ANALYZE FIELD →</span>
          </button>

        </div>

      </div>
    </header>
  );
};
