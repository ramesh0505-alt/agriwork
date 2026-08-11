import React, { useState } from 'react';
import type { HourlyForecast, Language } from '../types';

interface WeatherTimelineProps {
  currentLang: Language;
  hourly: HourlyForecast[];
  recommendedStart?: string;
}

export const WeatherTimeline: React.FC<WeatherTimelineProps> = ({ hourly }) => {
  const [selectedHour, setSelectedHour] = useState<HourlyForecast | null>(hourly[0] || null);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#182019]/10 gap-2">
        <div>
          <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
            CLIMATE CHRONOLOGY / 03
          </span>
          <h2 className="font-display text-2xl font-black text-[#10251B] uppercase mt-1">
            36-HOUR RAIN & SPRAYABILITY FORECAST
          </h2>
        </div>
        <span className="text-xs font-mono text-[#718D79]">Click hour block to inspect telemetry</span>
      </div>

      {/* Hourly Timeline Carousel Grid */}
      <div className="mt-6 overflow-x-auto pb-4 pt-2">
        <div className="flex space-x-3 min-w-max">
          {hourly.map((h, idx) => {
            const isSelected = selectedHour?.timestamp === h.timestamp;
            return (
              <button
                key={idx}
                onClick={() => setSelectedHour(h)}
                className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer w-24 ${
                  isSelected
                    ? 'bg-[#10251B] text-white border-[#164B32] shadow-lg scale-105'
                    : h.isFavorable
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950 hover:bg-emerald-100'
                    : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                }`}
              >
                <span className="text-[10px] font-mono font-bold block uppercase opacity-80">{h.time}</span>
                <span className="font-mono text-base font-black block mt-1">{h.rainProbability}%</span>
                <span className="text-[9px] font-mono font-semibold block mt-0.5 opacity-75">{h.windSpeed} km/h</span>
                <span className={`inline-block w-2 h-2 rounded-full mt-2 ${h.isFavorable ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Hour Telemetry Inspector Detail */}
      {selectedHour && (
        <div className="mt-4 p-4 rounded-2xl bg-[#10251B] text-white font-mono text-xs flex flex-wrap items-center justify-between gap-4 border border-[#164B32]">
          <div>
            <span className="text-[#718D79] block text-[10px] uppercase font-bold">SELECTED FORECAST HOUR</span>
            <span className="font-bold text-sm text-[#D7D2C6]">{selectedHour.time}</span>
          </div>

          <div className="flex items-center space-x-6">
            <div>
              <span className="text-[#718D79] block text-[10px] uppercase">Temperature</span>
              <span className="font-bold text-white">{selectedHour.temperature}°C</span>
            </div>
            <div>
              <span className="text-[#718D79] block text-[10px] uppercase">Rain Chance</span>
              <span className="font-bold text-white">{selectedHour.rainProbability}%</span>
            </div>
            <div>
              <span className="text-[#718D79] block text-[10px] uppercase">Wind Velocity</span>
              <span className="font-bold text-white">{selectedHour.windSpeed} km/h</span>
            </div>
            <div>
              <span className="text-[#718D79] block text-[10px] uppercase">Sprayability</span>
              <span className={`font-bold ${selectedHour.isFavorable ? 'text-emerald-400' : 'text-amber-400'}`}>
                {selectedHour.isFavorable ? 'FAVORABLE' : 'AVOID SPRAY'}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
