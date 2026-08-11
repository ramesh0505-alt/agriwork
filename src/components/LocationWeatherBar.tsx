import React, { useState } from 'react';
import { Navigation, Compass, MapPin, RefreshCw, AlertCircle, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
  const [isLocatingGPS, setIsLocatingGPS] = useState(false);
  const [gpsLocked, setGpsLocked] = useState(false);

  const handleDetectLocation = () => {
    setIsLocatingGPS(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocatingGPS(false);
          setGpsLocked(true);
          onLocationUpdate(pos.coords.latitude, pos.coords.longitude, 'Live GPS Position');
          setTimeout(() => setGpsLocked(false), 3000);
        },
        (err) => {
          console.warn('Geolocation failed', err);
          setIsLocatingGPS(false);
          alert('Could not retrieve live GPS coordinates. Please enter manually.');
        }
      );
    } else {
      setIsLocatingGPS(false);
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
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl border border-[#182019]/15 flex flex-col justify-between"
    >
      
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold text-[#718D79] uppercase tracking-widest bg-[#164B32]/10 px-3 py-1 rounded-full border border-[#164B32]/20">
            LOCATION TELEMETRY / 02
          </span>

          <div className="flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDetectLocation}
              disabled={isLocatingGPS}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#182019]/15 hover:bg-[#164B32]/10 text-xs font-mono font-bold text-[#10251B] flex items-center space-x-1.5 transition-all cursor-pointer shadow-2xs"
            >
              <Navigation className={`w-3.5 h-3.5 text-[#267044] ${isLocatingGPS ? 'animate-spin' : ''}`} />
              <span>{isLocatingGPS ? 'LOCATING...' : gpsLocked ? 'GPS LOCKED ✓' : 'Detect GPS'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowLocationInput(!showLocationInput)}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#182019]/15 hover:bg-[#164B32]/10 text-xs font-mono font-bold text-[#10251B] flex items-center space-x-1.5 transition-all cursor-pointer shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-[#A76B24]" />
              <span>{showLocationInput ? 'Close' : 'Set Lat/Lon'}</span>
            </motion.button>
          </div>
        </div>

        <h2 className="font-display text-2xl font-black text-[#10251B] uppercase mt-2">
          FIELD LOCATION & LIVE WEATHER
        </h2>

        {/* Central Location Visualization & Radar Pulse */}
        <div className="mt-4 p-4 rounded-2xl bg-[#10251B] text-[#D7D2C6] border border-[#164B32]/50 flex items-center justify-between relative overflow-hidden">
          <div className="relative z-10 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#164B32]/30 flex items-center justify-center text-[#267044] border border-[#164B32]">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] font-mono text-[#718D79] uppercase font-bold">FIELD RADAR POSITION</p>
              <p className="font-mono text-sm font-bold text-white uppercase flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#267044] inline mr-1" />
                <span>{fieldContext.locationName}</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 font-mono text-right">
            <span className="text-[10px] text-[#718D79] block uppercase font-bold">COORDINATES</span>
            <span className="text-xs font-bold text-[#267044] bg-[#267044]/10 px-2 py-0.5 rounded border border-[#267044]/30">
              {fieldContext.latitude.toFixed(2)}° N, {fieldContext.longitude.toFixed(2)}° E
            </span>
          </div>

          {/* Radar background pulse ring */}
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 rounded-full border border-[#267044]/20 animate-ping pointer-events-none" />
        </div>
      </div>

      {/* Manual Location Input Expansion */}
      <AnimatePresence>
        {showLocationInput && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleManualSubmit}
            className="mt-4 p-4 rounded-2xl bg-white border border-[#182019]/15 space-y-3"
          >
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
              className="w-full py-2 bg-[#10251B] text-white text-xs font-mono font-bold uppercase rounded-xl hover:bg-[#164B32] transition-colors"
            >
              APPLY LOCATION
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Live Weather Metrics Telemetry Grid */}
      <div className="mt-6">
        {isLoadingWeather ? (
          <div className="p-8 text-center space-y-2">
            <RefreshCw className="w-6 h-6 text-[#267044] animate-spin mx-auto" />
            <p className="text-xs font-mono text-[#718D79] uppercase font-bold tracking-wider">
              READING LOCAL CONDITIONS...
            </p>
            <div className="w-32 h-1 bg-[#267044]/20 rounded-full mx-auto overflow-hidden">
              <div className="w-full h-full bg-[#267044] animate-pulse" />
            </div>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <motion.div whileHover={{ y: -3 }} className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center shadow-xs">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">TEMP</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.temperature}°C</span>
              <span className="text-[10px] text-[#182019]/70 block truncate font-medium">{weather.conditionText}</span>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center shadow-xs">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">HUMIDITY</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.humidity}%</span>
              <span className="text-[10px] text-[#182019]/70 block truncate font-medium">{weather.humidity > 75 ? 'High fungal risk' : 'Normal'}</span>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center shadow-xs">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">WIND SPEED</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.windSpeed} <span className="text-xs font-normal">km/h</span></span>
              <span className="text-[10px] text-[#182019]/70 block truncate font-medium">{weather.windSpeed > 18 ? 'High spray drift' : 'Moderate wind'}</span>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="p-3.5 rounded-2xl bg-white border border-[#182019]/10 text-center shadow-xs">
              <span className="text-[10px] font-mono text-[#718D79] uppercase font-bold block">RAIN PROB</span>
              <span className="font-mono text-2xl font-black text-[#10251B]">{weather.rainProbability}%</span>
              <span className="text-[10px] text-[#182019]/70 block truncate font-medium">{weather.rainProbability > 45 ? 'Washout risk' : 'Clear sky'}</span>
            </motion.div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-amber-50 text-amber-900 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>WEATHER SIGNAL UNAVAILABLE. Check connection.</span>
          </div>
        )}
      </div>

    </motion.div>
  );
};
