-- ==============================================================================
-- seed.dev.sql — DEV ENVIRONMENT ONLY (NEVER RUN IN STAGING OR PRODUCTION)
-- Synthetic reference plans for MadrassaOS SaaS
-- ==============================================================================

INSERT INTO public.saas_plans (code, name, price_cents, billing_cycle_months, included_modules, max_students, is_trial_plan)
VALUES
  ('TRIAL-30D', 'Essai Découverte 30 jours', 0, 1, ARRAY['M01','M02','M03','M04','M05','M06'], 100, TRUE),
  ('ESSENTIEL-AN', 'Offre Essentiel (Annuel)', 65000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M13','M14'], 400, FALSE),
  ('PRO-COMPLET-AN', 'Offre Pro Complète (Annuel)', 180000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14'], 2500, FALSE)
ON CONFLICT (code) DO NOTHING;
