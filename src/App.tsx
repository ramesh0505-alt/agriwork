import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { FieldPulse } from './components/FieldPulse';
import { ScrollStory } from './components/ScrollStory';
import { CropScanner } from './components/CropScanner';
import { LocationWeatherBar } from './components/LocationWeatherBar';
import { DiagnosisResultCard } from './components/DiagnosisResultCard';
import { ActionWindowCard } from './components/ActionWindowCard';
import { WeatherTimeline } from './components/WeatherTimeline';
import { FarmerAdvisory } from './components/FarmerAdvisory';
import { FieldDashboard } from './components/FieldDashboard';
import { HistoryDrawer } from './components/HistoryDrawer';

import type {
  CropDiagnosis,
  DecisionResult,
  FieldContext,
  HourlyForecast,
  Language,
  SavedAnalysis,
  WeatherCondition,
} from './types';

import { analyzeCropImage } from './services/aiDiagnosis';
import { fetchLiveWeather } from './services/weatherApi';
import { computeDecisionAndActionWindow } from './services/actionWindowEngine';
import { fetchAnalysesFromDb, saveAnalysisToDb } from './services/supabase';
import type { SaveResult } from './services/supabase';

import { Shield, CheckCircle2, Cloud, HardDrive, AlertTriangle } from 'lucide-react';
import { translations } from './services/translations';

export function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const t = translations[currentLang];

  // Core App State
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [fieldContext, setFieldContext] = useState<FieldContext>({
    cropType: 'Tomato',
    growthStage: 'Vegetative',
    recentIrrigation: 'None',
    locationName: 'Guntur Rural, Andhra Pradesh',
    latitude: 16.3067,
    longitude: 80.4365,
  });

  const [weather, setWeather] = useState<WeatherCondition | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(false);

  const [diagnosis, setDiagnosis] = useState<CropDiagnosis | null>(null);
  const [decision, setDecision] = useState<DecisionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Persistence Status Toast State
  const [saveStatus, setSaveStatus] = useState<SaveResult | null>(null);

  // Active View Tab Navigation
  const [activeView, setActiveView] = useState<'home' | 'analyze' | 'dashboard'>('home');

  // History Drawer State
  const [historyOpen, setHistoryOpen] = useState<boolean>(false);
  const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);

  // Initial Weather & History Loading
  useEffect(() => {
    loadWeatherData(fieldContext.latitude, fieldContext.longitude);
    loadHistoryData();
  }, []);

  const loadHistoryData = async () => {
    const records = await fetchAnalysesFromDb();
    setSavedAnalyses(records);
  };

  const loadWeatherData = async (lat: number, lon: number, locationOverride?: string) => {
    setIsLoadingWeather(true);
    try {
      const weatherData = await fetchLiveWeather(lat, lon);
      setWeather(weatherData.current);
      setHourlyForecast(weatherData.hourly);
      if (locationOverride || weatherData.locationName) {
        setFieldContext((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lon,
          locationName: locationOverride || weatherData.locationName,
        }));
      }
    } catch (e) {
      console.warn('Weather load error', e);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  const handleLocationUpdate = (lat: number, lon: number, name?: string) => {
    loadWeatherData(lat, lon, name);
  };

  const handleRunAnalysis = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setSaveStatus(null);
    try {
      // 1. Run Vision AI Diagnosis
      const diagResult = await analyzeCropImage(selectedImage, fieldContext.cropType);
      setDiagnosis(diagResult);

      // 2. Fetch/Refresh Live Weather
      const weatherData = await fetchLiveWeather(fieldContext.latitude, fieldContext.longitude);
      const activeWeather = weather || weatherData.current;
      const activeHourly = hourlyForecast.length > 0 ? hourlyForecast : weatherData.hourly;

      // 3. Compute Action Window Engine Decision
      const decisionResult = computeDecisionAndActionWindow(
        diagResult,
        activeWeather,
        activeHourly
      );
      setDecision(decisionResult);

      // 4. Save Record to Database / Storage
      const newRecord: SavedAnalysis = {
        id: `analysis-${Date.now()}`,
        createdAt: new Date().toISOString(),
        imageUrl: selectedImage,
        cropContext: fieldContext,
        diagnosis: diagResult,
        weather: activeWeather,
        decision: decisionResult,
      };

      const result = await saveAnalysisToDb(newRecord);
      setSaveStatus(result);
      setSavedAnalyses((prev) => [newRecord, ...prev]);

      // Scroll smoothly to results
      setTimeout(() => {
        const resultsEl = document.getElementById('results-section');
        resultsEl?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    } catch (err) {
      console.error('Analysis execution failed', err);
      alert('Analysis encountered an unexpected error. Please retake the leaf photo.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Quick Preset Handlers for Hackathon Judge Demonstrations
  const handleSelectJudgePreset = (preset: 'tomato' | 'apple' | 'cotton') => {
    setActiveView('analyze');
    if (preset === 'tomato') {
      setSelectedImage('https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=800&q=80');
      setFieldContext({
        cropType: 'Tomato',
        growthStage: 'Fruiting',
        recentIrrigation: 'Rainfall',
        locationName: 'Guntur Rural, Andhra Pradesh',
        latitude: 16.3067,
        longitude: 80.4365,
      });
      const rainyCurrent: WeatherCondition = {
        temperature: 26,
        humidity: 88,
        windSpeed: 14,
        precipitation: 4.2,
        rainProbability: 75,
        conditionText: 'Heavy Rain Showers',
        iconCode: '63',
      };
      const rainyHourly: HourlyForecast[] = Array.from({ length: 24 }, (_, i) => {
        const d = new Date(Date.now() + i * 3600000);
        const rainProb = i < 8 ? 75 : i >= 12 && i < 18 ? 20 : 50;
        return {
          time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: d.getTime(),
          temperature: 25,
          rainProbability: rainProb,
          windSpeed: 12,
          precipitation: rainProb > 50 ? 2.5 : 0,
          humidity: 85,
          isFavorable: rainProb < 30,
        };
      });
      setWeather(rainyCurrent);
      setHourlyForecast(rainyHourly);
    } else if (preset === 'apple') {
      setSelectedImage('https://images.unsplash.com/photo-1508672019048-805479767513?auto=format&fit=crop&w=800&q=80');
      setFieldContext({
        cropType: 'Apple',
        growthStage: 'Vegetative',
        recentIrrigation: 'None',
        locationName: 'Shimla, Himachal Pradesh',
        latitude: 31.1048,
        longitude: 77.1734,
      });
      const clearCurrent: WeatherCondition = {
        temperature: 22,
        humidity: 55,
        windSpeed: 8,
        precipitation: 0,
        rainProbability: 10,
        conditionText: 'Clear Sunny Sky',
        iconCode: '0',
      };
      setWeather(clearCurrent);
    } else if (preset === 'cotton') {
      setSelectedImage('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80');
      setFieldContext({
        cropType: 'Cotton',
        growthStage: 'Flowering',
        recentIrrigation: 'Light',
        locationName: 'Ludhiana, Punjab',
        latitude: 30.9010,
        longitude: 75.8573,
      });
    }
  };

  const handleSelectHistoryItem = (item: SavedAnalysis) => {
    setActiveView('analyze');
    setSelectedImage(item.imageUrl);
    setFieldContext(item.cropContext);
    setDiagnosis(item.diagnosis);
    setWeather(item.weather);
    setDecision(item.decision);
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div className="min-h-screen bg-[#F3F0E7] text-[#10251B] flex flex-col font-sans selection:bg-[#267044] selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onOpenHistory={() => setHistoryOpen(true)}
        onSelectJudgePreset={handleSelectJudgePreset}
        savedCount={savedAnalyses.length}
        onNavigateView={setActiveView}
        activeView={activeView}
      />

      {/* Main Body Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        
        {/* VIEW 1: HOME FIELD PULSE & SCROLL STORY */}
        {activeView === 'home' && (
          <div className="space-y-12">
            <FieldPulse
              currentLang={currentLang}
              locationName={fieldContext.locationName}
              temperature={weather?.temperature || 28}
              humidity={weather?.humidity || 74}
              windSpeed={weather?.windSpeed || 14}
              rainProbability={weather?.rainProbability || 65}
              onStartAnalyze={() => setActiveView('analyze')}
            />

            <ScrollStory onStartAnalyze={() => setActiveView('analyze')} />
          </div>
        )}

        {/* VIEW 2: CROP SCANNER & DECISION REPORT */}
        {activeView === 'analyze' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CropScanner
                currentLang={currentLang}
                selectedImage={selectedImage}
                onImageSelected={setSelectedImage}
                fieldContext={fieldContext}
                onContextChange={setFieldContext}
                isAnalyzing={isAnalyzing}
                onRunAnalysis={handleRunAnalysis}
              />

              <LocationWeatherBar
                currentLang={currentLang}
                fieldContext={fieldContext}
                onLocationUpdate={handleLocationUpdate}
                weather={weather}
                isLoadingWeather={isLoadingWeather}
              />
            </div>

            {/* Diagnostic Results & Action Decision Output */}
            {diagnosis && decision && (
              <div id="results-section" className="space-y-6 pt-4 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#182019]/10 pb-3 gap-2">
                  <h2 className="font-display text-xl font-extrabold text-[#10251B] flex items-center space-x-2">
                    <CheckCircle2 className="w-6 h-6 text-[#267044]" />
                    <span>Field Intelligence & Decision Report</span>
                  </h2>

                  {/* Supabase Persistence Status Toast Banner */}
                  {saveStatus && (
                    <div className={`px-3 py-1 rounded-xl text-xs font-mono font-semibold flex items-center space-x-1.5 border ${
                      saveStatus.syncState === 'SYNCED'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : saveStatus.syncState === 'LOCAL_FALLBACK'
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-red-100 text-red-900 border-red-300'
                    }`}>
                      {saveStatus.syncState === 'SYNCED' ? (
                        <>
                          <Cloud className="w-3.5 h-3.5 text-emerald-700" />
                          <span>SYNCED (Supabase Cloud)</span>
                        </>
                      ) : saveStatus.syncState === 'LOCAL_FALLBACK' ? (
                        <>
                          <HardDrive className="w-3.5 h-3.5 text-[#A76B24]" />
                          <span>LOCAL_FALLBACK (Saved locally)</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          <span>SYNC_FAILED ({saveStatus.errorDetails})</span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <ActionWindowCard currentLang={currentLang} decision={decision} />
                <DiagnosisResultCard currentLang={currentLang} diagnosis={diagnosis} imageSrc={selectedImage} onRetakePhoto={() => setSelectedImage('')} />
                <WeatherTimeline currentLang={currentLang} hourly={hourlyForecast} recommendedStart={decision.recommendedWindow?.start} />
                <FarmerAdvisory currentLang={currentLang} diagnosis={diagnosis} decision={decision} />
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: FIELD DASHBOARD WORKSPACE */}
        {activeView === 'dashboard' && (
          <FieldDashboard
            analyses={savedAnalyses}
            onSelectAnalysis={handleSelectHistoryItem}
            onNewScan={() => setActiveView('analyze')}
          />
        )}

      </main>

      {/* Persistence History Drawer */}
      <HistoryDrawer
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        analyses={savedAnalyses}
        onSelectAnalysis={handleSelectHistoryItem}
      />

      {/* Footer */}
      <footer className="bg-[#10251B] text-[#D7D2C6]/80 border-t border-[#164B32]/40 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#267044]" />
            <span className="font-display font-bold text-white tracking-widest uppercase">KRISHI-SHIELD</span>
            <span className="font-mono text-[#718D79]">• 3D WebGL Field Instrument v1.0</span>
          </div>
          <p className="text-center sm:text-right max-w-md text-[#D7D2C6]/60 leading-normal font-medium">
            {t.disclaimer}
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
