ALTER TABLE public.site_stats
  ADD COLUMN published BOOLEAN NOT NULL DEFAULT true;

DROP POLICY "Public read stats" ON public.site_stats;
CREATE POLICY "Public read published stats"
  ON public.site_stats
  FOR SELECT
  TO public
  USING (published = true);

DROP POLICY "SEO settings are viewable by everyone" ON public.seo_settings;
CREATE POLICY "SEO settings are viewable by everyone"
  ON public.seo_settings
  FOR SELECT
  TO public
  USING (id = 1);

DROP POLICY "Public read settings" ON public.site_settings;
CREATE POLICY "Public read settings"
  ON public.site_settings
  FOR SELECT
  TO public
  USING (id = 1);