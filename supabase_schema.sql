-- KRISHI-SHIELD Supabase Idempotent Database Schema
-- Run this SQL in your Supabase SQL Editor (https://supabase.com/dashboard/project/hjguvtybabgjpjnxttoq/sql)

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Fields Table
CREATE TABLE IF NOT EXISTS public.fields (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  latitude NUMERIC(10, 7) NOT NULL,
  longitude NUMERIC(10, 7) NOT NULL,
  crop TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Crop Analyses Table
CREATE TABLE IF NOT EXISTS public.crop_analyses (
  id TEXT PRIMARY KEY,
  field_id UUID REFERENCES public.fields(id) ON DELETE SET NULL,
  image_url TEXT,
  crop TEXT NOT NULL,
  disease TEXT NOT NULL,
  confidence NUMERIC(4, 3) NOT NULL,
  severity TEXT NOT NULL,
  symptoms JSONB,
  risk_factors JSONB,
  diagnosis_explanation TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Weather Snapshots Table
CREATE TABLE IF NOT EXISTS public.weather_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  field_id UUID REFERENCES public.fields(id) ON DELETE SET NULL,
  temperature NUMERIC(5, 2),
  humidity NUMERIC(5, 2),
  wind_speed NUMERIC(5, 2),
  rain_probability NUMERIC(5, 2),
  precipitation NUMERIC(5, 2),
  forecast_data JSONB,
  captured_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Advisories Table
CREATE TABLE IF NOT EXISTS public.advisories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id TEXT REFERENCES public.crop_analyses(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  risk_score INT NOT NULL,
  recommended_start TEXT,
  recommended_end TEXT,
  reason TEXT,
  actions JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_crop_analyses_created_at ON public.crop_analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_advisories_analysis_id ON public.advisories(analysis_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisories ENABLE ROW LEVEL SECURITY;

-- Safely recreate RLS Policies for Anonymous Hackathon Field Submissions (Read & Insert only, NO Update/Delete)
DROP POLICY IF EXISTS "Allow anon insert crop_analyses" ON public.crop_analyses;
DROP POLICY IF EXISTS "Allow anon read crop_analyses" ON public.crop_analyses;

CREATE POLICY "Allow anon insert crop_analyses" ON public.crop_analyses FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon read crop_analyses" ON public.crop_analyses FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow anon insert advisories" ON public.advisories;
DROP POLICY IF EXISTS "Allow anon read advisories" ON public.advisories;

CREATE POLICY "Allow anon insert advisories" ON public.advisories FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anon read advisories" ON public.advisories FOR SELECT USING (true);
