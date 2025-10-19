-- Create table for storing crop diagnoses
CREATE TABLE IF NOT EXISTS public.diagnoses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  disease TEXT NOT NULL,
  confidence DECIMAL(3,2) NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high')),
  description TEXT NOT NULL,
  symptoms JSONB NOT NULL DEFAULT '[]'::jsonb,
  treatment JSONB NOT NULL DEFAULT '[]'::jsonb,
  prevention JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_diagnoses_created_at ON public.diagnoses(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.diagnoses ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read diagnoses (public app)
CREATE POLICY "Anyone can view diagnoses" ON public.diagnoses
  FOR SELECT USING (true);

-- Create policy to allow anyone to insert diagnoses (public app)
CREATE POLICY "Anyone can insert diagnoses" ON public.diagnoses
  FOR INSERT WITH CHECK (true);

-- Create storage bucket for crop images
INSERT INTO storage.buckets (id, name, public)
VALUES ('crop-images', 'crop-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for crop images
CREATE POLICY "Anyone can upload crop images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'crop-images');

CREATE POLICY "Anyone can view crop images"
ON storage.objects FOR SELECT
USING (bucket_id = 'crop-images');

CREATE POLICY "Anyone can delete their crop images"
ON storage.objects FOR DELETE
USING (bucket_id = 'crop-images');