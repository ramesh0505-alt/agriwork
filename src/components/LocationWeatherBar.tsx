import React, { useState } from 'react';
import { Navigation, Compass, MapPin, RefreshCw, AlertCircle } from 'lucide-react';
import type { FieldContext, Language, WeatherCondition } from '../types';

interface LocationWeatherBarProps {
  currentLang: Language;
  fieldContext: FieldContext;
  onLocationUpdate: (lat: number, lon: number, name?: string) => void;
  weather: WeatherCondition | null;
  isLoadingWeather: boolean;
}

export const LocationWeatherBar: React.FC<LocationWeatherBarProps> = ({
  fieldContext,
  onLocationUpdate,
  weather,
  isLoadingWeather,
}) => {
  const [customLat, setCustomLat] = useState(String(fieldContext.latitude));
  const [customLon, setCustomLon] = useState(String(fieldContext.longitude));
  const [showLocationInput, setShowLocationInput] = useState(false);

  const handleDetectLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onLocationUpdate(pos.coords.latitude, pos.coords.longitude, 'Live GPS Position');
        },
        (err) => {
          console.warn('Geolocation failed', err);
          alert('Could not retrieve live GPS coordinates. Please enter manually.');
        }
      );
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = parseFloat(customLat);
    const lon = parseFloat(customLon);
    if (!isNaN(lat) && !isNaN(lon)) {
      onLocationUpdate(lat, lon, `Custom Coordinates (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`);
      setShowLocationInput(false);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15 flex flex-col justify-between">
      
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
            LOCATION TELEMETRY / 02
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleDetectLocation}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#182019]/15 hover:bg-[#164B32]/10 text-xs font-mono font-bold text-[#10251B] flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#267044]" />
              <span>Detect GPS</span>
            </button>
            <button
              onClick={() => setShowLocationInput(!showLocationInput)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#182019]/15 hover:bg-[#164B32]/10 text-xs font-mono font-bold text-[#10251B] flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#A76B24]" />
              <span>{showLocationInput ? 'Close' : 'Set Lat/Lon'}</span>
            </button>
          </div>
        </div>

        <h2 className="font-display text-2xl font-black text-[#10251B] uppercase mt-2">
          FIELD LOCATION & LIVE WEATHER
        </h2>
        <p className="text-xs text-[#182019]/70 font-mono mt-1 flex items-center space-x-1">
          <MapPin className="w-3.5 h-3.5 text-[#267044]" />
          <span>{fieldContext.locationName}</span>
        </p>
      </div>

      {/* Optional Manual Location Input */}
      {showLocationInput && (
        <form onSubmit={handleManualSubmit} className="mt-4 p-4 rounded-2xl bg-white border border-[#182019]/15 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-[#10251B] mb-1">Latitude</label>
              <input
                type="text"
                value={customLat}
                onChange={(e) => setCustomLat(e.target.value)}
                className="w-full text-xs font-mono bg-[#F3F0E7] p-2 rounded-xl border border-[#182019]/20"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-[#10251B] mb-1">Longitude</label>
              <input
                type="text"
                value={customLon}
                onChange={(e) => setCustomLon(e.target.value)}
                className="w-full text-xs font-mono bg-[#F3F0E7] p-2 rounded-xl border border-[#182019]/20"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-[#10251B] text-white text-xs font-mono font-bold uppercase rounded-xl"
          >
            Update Coordinates
          </button>
        </form>
      )}

      {/* Live Weather Metrics Telemetry Grid */}
      <div className="mt-6">
        {isLoadingWeather ? (
          <div className="p-8 text-center space-y-2">
            <RefreshCw className="w-6 h-6 text-[#267044] animate-spin mx-auto" />
            <p className="text-xs font-mono text-[#718D79] uppercase">Fetching Open-Meteo Telemetry...</p>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">TEMP</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.temperature}°C</span>
              <span className="text-[10px] text-[#182019]/70 block truncate">{weather.conditionText}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">HUMIDITY</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.humidity}%</span>
              <span className="text-[10px] text-[#182019]/70 block truncate">{weather.humidity > 75 ? 'High fungal risk' : 'Normal'}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WIND SPEED</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.windSpeed} <span className="text-xs font-normal">km/h</span></span>
              <span className="text-[10px] text-[#182019]/70 block truncate">{weather.windSpeed > 18 ? 'High spray drift' : 'Moderate wind'}</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">RAIN PROB</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.rainProbability}%</span>
              <span className="text-[10px] text-[#182019]/70 block truncate">{weather.rainProbability > 45 ? 'Washout risk' : 'Clear sky'}</span>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-amber-50 text-amber-900 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Weather telemetry unavailable. Check network connection.</span>
          </div>
        )}
      </div>

    </div>
  );
};
