export type ActionStatus = 'ACT' | 'WAIT' | 'MONITOR';

export interface VisibleSymptom {
  id: string;
  name: string;
  location: string;
  description: string;
  xPercentage?: number;
  yPercentage?: number;
}

export interface CropDiagnosis {
  crop: string;
  disease: string;
  confidence: number;
  severity: 'low' | 'moderate' | 'high' | 'severe';
  symptoms: VisibleSymptom[];
  risk_factors: string[];
  recommended_actions: string[];
  monitoring_steps: string[];
  explanation: string;
  treatmentCategory: string;
  safePrecaution: string;
}

export interface WeatherCondition {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  rainProbability: number;
  conditionText: string;
  iconCode: string;
}

export interface HourlyForecast {
  time: string;
  timestamp: number;
  temperature: number;
  rainProbability: number;
  windSpeed: number;
  precipitation: number;
  humidity: number;
  isFavorable: boolean;
}

export interface ActionWindow {
  start: string;
  end: string;
  durationHours: number;
  reason: string;
  confidence: number;
}

export interface DecisionResult {
  status: ActionStatus;
  riskScore: number;
  recommendedWindow: ActionWindow | null;
  primaryReason: string;
  weatherFactors: {
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    details: string;
  }[];
  actNowImpact: {
    washoutRisk: 'Low' | 'Moderate' | 'High';
    sprayEfficacy: 'Optimal' | 'Reduced' | 'Poor';
    driftDanger: 'Low' | 'Moderate' | 'High';
  };
  wait24hImpact: {
    diseaseSpreadRisk: 'Low' | 'Elevated' | 'High';
    sprayEfficacy: 'Optimal';
    weatherMatch: 'Favorable' | 'Unfavorable';
  };
}

export interface FieldContext {
  cropType: string;
  growthStage: 'Seedling' | 'Vegetative' | 'Flowering' | 'Fruiting' | 'Harvest';
  recentIrrigation: 'None' | 'Light' | 'Heavy' | 'Rainfall';
  locationName: string;
  latitude: number;
  longitude: number;
}

export interface SavedAnalysis {
  id: string;
  createdAt: string;
  imageUrl: string;
  cropContext: FieldContext;
  diagnosis: CropDiagnosis;
  weather: WeatherCondition;
  decision: DecisionResult;
}

export type Language = 'en' | 'te' | 'hi';
