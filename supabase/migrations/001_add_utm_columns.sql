-- Add UTM tracking columns to purchases table
-- Run this BEFORE deploying the code that writes UTM data

ALTER TABLE public.purchases
  ADD COLUMN IF NOT EXISTS utm_source TEXT,
  ADD COLUMN IF NOT EXISTS utm_medium TEXT,
  ADD COLUMN IF NOT EXISTS utm_campaign TEXT;

-- Index for attribution analysis
CREATE INDEX IF NOT EXISTS idx_purchases_utm_source ON public.purchases(utm_source)
  WHERE utm_source IS NOT NULL;
