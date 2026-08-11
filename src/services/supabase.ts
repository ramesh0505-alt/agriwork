import { createClient } from '@supabase/supabase-js';
import type { SavedAnalysis } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://hjguvtybabgjpjnxttoq.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_QxIqPbExwj5SzXnKAF-2gA_9qfbuvrK';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export type SyncState = 'SYNCED' | 'LOCAL_FALLBACK' | 'SYNC_FAILED';

export interface SaveResult {
  syncState: SyncState;
  analysisId: string;
  errorDetails?: string;
}

const LOCAL_STORAGE_KEY = 'krishi_shield_saved_analyses_v1';

export async function saveAnalysisToDb(record: SavedAnalysis): Promise<SaveResult> {
  // 1. Always save to localStorage first for instant offline fallback
  saveToLocalStorage(record);

  // 2. Attempt remote Supabase insert into crop_analyses and advisories
  try {
    const { error: cropError } = await supabase
      .from('crop_analyses')
      .insert({
        id: record.id,
        created_at: record.createdAt,
        image_url: record.imageUrl,
        crop_type: record.cropContext.cropType,
        growth_stage: record.cropContext.growthStage,
        disease_name: record.diagnosis.disease,
        confidence: record.diagnosis.confidence,
        severity: record.diagnosis.severity,
        action_status: record.decision.status,
        risk_score: record.decision.riskScore,
        latitude: record.cropContext.latitude,
        longitude: record.cropContext.longitude,
      });

    if (cropError) {
      console.warn('Supabase crop_analyses insert error:', cropError);
      return {
        syncState: 'LOCAL_FALLBACK',
        analysisId: record.id,
        errorDetails: cropError.message,
      };
    }

    // Insert linked advisory
    const { error: advError } = await supabase
      .from('advisories')
      .insert({
        id: `adv-${Date.now()}`,
        analysis_id: record.id,
        action_status: record.decision.status,
        recommended_window_start: record.decision.recommendedWindow?.start || null,
        recommended_window_end: record.decision.recommendedWindow?.end || null,
        primary_reason: record.decision.primaryReason,
        treatment_category: record.diagnosis.treatmentCategory,
        safe_precaution: record.diagnosis.safePrecaution,
      });

    if (advError) {
      console.warn('Supabase advisories insert error:', advError);
    }

    return {
      syncState: 'SYNCED',
      analysisId: record.id,
    };
  } catch (err: any) {
    console.warn('Supabase connection exception:', err);
    return {
      syncState: 'LOCAL_FALLBACK',
      analysisId: record.id,
      errorDetails: err?.message || 'Network unreachable',
    };
  }
}

export async function fetchAnalysesFromDb(): Promise<SavedAnalysis[]> {
  try {
    const { data: cropData, error } = await supabase
      .from('crop_analyses')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error || !cropData || cropData.length === 0) {
      return getFromLocalStorage();
    }

    return cropData.map((row: any) => ({
      id: row.id,
      createdAt: row.created_at,
      imageUrl: row.image_url || 'https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=800&q=80',
      cropContext: {
        cropType: row.crop_type || 'Tomato',
        growthStage: row.growth_stage || 'Vegetative',
        recentIrrigation: 'None',
        locationName: 'Guntur Rural, Andhra Pradesh',
        latitude: row.latitude || 16.3067,
        longitude: row.longitude || 80.4365,
      },
      diagnosis: {
        crop: row.crop_type || 'Tomato',
        disease: row.disease_name || 'Early Blight',
        confidence: row.confidence || 0.92,
        severity: row.severity || 'moderate',
        symptoms: [],
        risk_factors: [],
        recommended_actions: ['Prune spotted foliage', 'Apply protective foliar spray'],
        monitoring_steps: ['Check leaf undersides'],
        explanation: 'Fungal infection detected from visual lesions.',
        treatmentCategory: 'Locally Approved Protective Foliar Spray',
        safePrecaution: 'Use PPE. Avoid spraying during rain.',
      },
      weather: {
        temperature: 26,
        humidity: 85,
        windSpeed: 12,
        precipitation: 2.1,
        rainProbability: 70,
        conditionText: 'Rain Showers',
        iconCode: '63',
      },
      decision: {
        status: row.action_status || 'WAIT',
        riskScore: row.risk_score || 75,
        recommendedWindow: {
          start: 'Tomorrow 06:00 AM',
          end: 'Tomorrow 09:00 AM',
          durationHours: 3,
          reason: 'Clear 3-hour low rain window',
          confidence: 0.9,
        },
        primaryReason: 'High rain wash-off risk in current window.',
        weatherFactors: [],
        actNowImpact: { washoutRisk: 'High', sprayEfficacy: 'Poor', driftDanger: 'Low' },
        wait24hImpact: { diseaseSpreadRisk: 'Elevated', sprayEfficacy: 'Optimal', weatherMatch: 'Favorable' },
      },
    }));
  } catch (err) {
    console.warn('Fetch from Supabase failed, falling back to local storage', err);
    return getFromLocalStorage();
  }
}

function saveToLocalStorage(record: SavedAnalysis) {
  try {
    const existing = getFromLocalStorage();
    const updated = [record, ...existing.filter(item => item.id !== record.id)].slice(0, 30);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('localStorage save failed', e);
  }
}

function getFromLocalStorage(): SavedAnalysis[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}
