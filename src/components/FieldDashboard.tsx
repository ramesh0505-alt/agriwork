import React from 'react';
import { ArrowUpRight, Sparkles, FolderOpen } from 'lucide-react';
import type { SavedAnalysis } from '../types';

interface FieldDashboardProps {
  analyses: SavedAnalysis[];
  onSelectAnalysis: (item: SavedAnalysis) => void;
  onNewScan: () => void;
}

export const FieldDashboard: React.FC<FieldDashboardProps> = ({
  analyses,
  onSelectAnalysis,
  onNewScan,
}) => {
  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
              FIELD JOURNAL WORKSPACE / 05
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-[#10251B] uppercase mt-1">
            SAVED FIELD SCANS & DECISION HISTORY
          </h1>
          <p className="text-xs text-[#182019]/70 mt-1 max-w-xl font-medium">
            Review past visual diagnoses, climate decision logs, and action window records.
          </p>
        </div>

        <button
          onClick={onNewScan}
          className="px-6 py-3.5 rounded-2xl bg-[#267044] hover:bg-[#164B32] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg hover:scale-105 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>NEW FIELD SCAN →</span>
        </button>
      </div>

      {/* Analysis Records Grid */}
      {analyses.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4 border border-[#182019]/15">
          <FolderOpen className="w-12 h-12 text-[#718D79] mx-auto stroke-[1.5]" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#10251B] uppercase">NO SAVED FIELD SCANS YET</h3>
            <p className="text-xs text-[#182019]/70 mt-1 max-w-sm mx-auto">
              Run your first live pathology scan to start building your field decision journal.
            </p>
          </div>
          <button
            onClick={onNewScan}
            className="px-6 py-3 bg-[#10251B] text-white text-xs font-mono font-bold uppercase rounded-xl inline-flex items-center space-x-2"
          >
            <span>START LIVE FIELD SCAN</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analyses.map((item) => {
            const dateStr = new Date(item.createdAt).toLocaleDateString([], {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={item.id}
                onClick={() => onSelectAnalysis(item)}
                className="group glass-panel rounded-3xl overflow-hidden border border-[#182019]/15 hover:border-[#267044] transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 bg-[#10251B] relative overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.diagnosis.disease}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#10251B]/90 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20 text-[10px] font-mono font-bold text-white uppercase">
                      {item.cropContext.cropType}
                    </div>

                    <div className={`absolute top-3 right-3 px-3 py-1 rounded-xl text-[10px] font-mono font-bold uppercase border ${
                      item.decision.status === 'ACT'
                        ? 'bg-[#267044] text-white border-[#164B32]'
                        : item.decision.status === 'WAIT'
                        ? 'bg-[#A76B24] text-white border-[#A76B24]'
                        : 'bg-[#77796F] text-white border-[#77796F]'
                    }`}>
                      {item.decision.status}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold">{dateStr}</span>
                      <h4 className="font-display font-black text-lg text-[#10251B] uppercase leading-snug mt-0.5 group-hover:text-[#267044] transition-colors">
                        {item.diagnosis.disease}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#182019]/80 pt-2 border-t border-[#182019]/10">
                      <span>Confidence: <strong className="text-[#10251B]">{Math.round(item.diagnosis.confidence * 100)}%</strong></span>
                      <span>Risk: <strong className="text-[#10251B]">{item.decision.riskScore}/100</strong></span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0 flex items-center justify-between text-xs font-mono font-bold text-[#267044]">
                  <span>RE-INSPECT REPORT</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
