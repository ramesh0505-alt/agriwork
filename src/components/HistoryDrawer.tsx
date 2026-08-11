import React from 'react';
import { X, History, ArrowRight } from 'lucide-react';
import type { SavedAnalysis } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  analyses: SavedAnalysis[];
  onSelectAnalysis: (item: SavedAnalysis) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  analyses,
  onSelectAnalysis,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end transition-opacity">
      <div className="w-full max-w-md bg-[#F3F0E7] h-full shadow-2xl flex flex-col justify-between border-l border-[#182019]/20 animate-slideInRight">
        
        {/* Top Header */}
        <div className="p-6 border-b border-[#182019]/15 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-[#267044]" />
            <h2 className="font-display text-lg font-black text-[#10251B] uppercase tracking-wide">
              FIELD JOURNAL HISTORY
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#182019]/70 hover:bg-[#10251B]/10 hover:text-[#10251B] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Saved Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {analyses.length === 0 ? (
            <div className="text-center py-12 text-[#182019]/60 font-mono text-xs">
              No saved scans recorded yet.
            </div>
          ) : (
            analyses.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectAnalysis(item);
                  onClose();
                }}
                className="p-4 rounded-2xl bg-white border border-[#182019]/15 hover:border-[#267044] transition-all cursor-pointer shadow-xs hover:shadow-md flex items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                  <h4 className="font-display font-bold text-sm text-[#10251B] uppercase group-hover:text-[#267044] transition-colors">
                    {item.diagnosis.disease}
                  </h4>
                  <p className="text-[11px] font-mono text-[#182019]/70">
                    Status: <strong className="text-[#10251B]">{item.decision.status}</strong>
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#267044] group-hover:translate-x-1 transition-transform" />
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#182019]/15 bg-white text-center text-xs font-mono text-[#718D79]">
          KRISHI-SHIELD Journal Persistence
        </div>

      </div>
    </div>
  );
};
