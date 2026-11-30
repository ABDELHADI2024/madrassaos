-- Remote migration 20261129171601 (v3_07_public_prospect_rpc)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

CREATE OR REPLACE FUNCTION public.v3_submit_saas_prospect(
  p_school_name TEXT,
  p_contact_name TEXT,
  p_contact_email TEXT,
  p_contact_phone TEXT DEFAULT NULL,
  p_city TEXT DEFAULT NULL,
  p_notes TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE v_id UUID;
BEGIN
  IF length(trim(coalesce(p_school_name, ''))) < 2 OR length(trim(coalesce(p_contact_email, ''))) < 5 THEN
    RAISE EXCEPTION 'Invalid prospect payload';
  END IF;
  INSERT INTO public.saas_prospects (school_name, contact_name, contact_email, contact_phone, city, notes, stage)
  VALUES (trim(p_school_name), trim(p_contact_name), trim(p_contact_email), nullif(trim(p_contact_phone), ''), nullif(trim(p_city), ''), nullif(trim(p_notes), ''), 'lead')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(text, text, text, text, text, text) TO anon, authenticated;
