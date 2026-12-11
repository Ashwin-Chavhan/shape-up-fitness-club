
CREATE TABLE public.seo_settings (
  id INT PRIMARY KEY DEFAULT 1,
  meta_title TEXT,
  meta_description TEXT,
  meta_keywords TEXT,
  canonical_url TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image TEXT,
  twitter_handle TEXT,
  google_analytics_id TEXT,
  google_site_verification TEXT,
  robots TEXT DEFAULT 'index, follow',
  sitemap_url TEXT,
  structured_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT seo_settings_single_row CHECK (id = 1)
);

GRANT SELECT ON public.seo_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.seo_settings TO authenticated;
GRANT ALL ON public.seo_settings TO service_role;

ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "SEO settings are viewable by everyone"
  ON public.seo_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins manage SEO settings"
  ON public.seo_settings FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER seo_settings_updated_at
  BEFORE UPDATE ON public.seo_settings
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

INSERT INTO public.seo_settings (id, meta_title, meta_description, og_title, og_description, robots)
VALUES (
  1,
  'Shape Up Fitness Club — Premium Gym & Personal Training',
  'Transform your body at Shape Up Fitness Club. World-class trainers, cutting-edge equipment, and premium programs designed for real results.',
  'Shape Up Fitness Club',
  'Where champions are forged.',
  'index, follow'
);
