-- LOT-15: Applications Mobiles Android & iOS (Push tokens par appareil/utilisateur & préférences de notifications)
-- Strict RLS: chaque utilisateur authentifié gère exclusivement ses propres tokens et préférences.
-- Aucune donnée sensible stockée dans les payloads de notification.

CREATE TABLE IF NOT EXISTS public.mobile_push_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
  expo_push_token TEXT NOT NULL CHECK (char_length(trim(expo_push_token)) >= 10),
  platform TEXT NOT NULL CHECK (platform IN ('ios', 'android', 'web')),
  device_label TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  revoked_at TIMESTAMPTZ,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, expo_push_token)
);

CREATE INDEX IF NOT EXISTS idx_mobile_push_tokens_user_active
  ON public.mobile_push_tokens (user_id, is_active)
  WHERE is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_mobile_push_tokens_school
  ON public.mobile_push_tokens (school_id)
  WHERE school_id IS NOT NULL;

ALTER TABLE public.mobile_push_tokens ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS mobile_push_tokens_select_self ON public.mobile_push_tokens;
CREATE POLICY mobile_push_tokens_select_self
  ON public.mobile_push_tokens FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS mobile_push_tokens_insert_self ON public.mobile_push_tokens;
CREATE POLICY mobile_push_tokens_insert_self
  ON public.mobile_push_tokens FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND (
      school_id IS NULL
      OR EXISTS (
        SELECT 1 FROM public.memberships m
         WHERE m.user_id = auth.uid()
           AND m.school_id = mobile_push_tokens.school_id
           AND m.status = 'active'
      )
      OR EXISTS (
        SELECT 1 FROM public.guardians g
         WHERE g.user_id = auth.uid()
           AND g.school_id = mobile_push_tokens.school_id
      )
      OR EXISTS (
        SELECT 1 FROM public.students s
         WHERE s.user_id = auth.uid()
           AND s.school_id = mobile_push_tokens.school_id
      )
    )
  );

DROP POLICY IF EXISTS mobile_push_tokens_update_self ON public.mobile_push_tokens;
CREATE POLICY mobile_push_tokens_update_self
  ON public.mobile_push_tokens FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS mobile_push_tokens_delete_self ON public.mobile_push_tokens;
CREATE POLICY mobile_push_tokens_delete_self
  ON public.mobile_push_tokens FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS public.mobile_notification_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  grades_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  attendance_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  homework_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  finance_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  messages_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  quiet_hours_start TIME,
  quiet_hours_end TIME,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, school_id)
);

CREATE INDEX IF NOT EXISTS idx_mobile_notif_prefs_user_school
  ON public.mobile_notification_preferences (user_id, school_id);

ALTER TABLE public.mobile_notification_preferences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS mobile_notif_prefs_select_self ON public.mobile_notification_preferences;
CREATE POLICY mobile_notif_prefs_select_self
  ON public.mobile_notification_preferences FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS mobile_notif_prefs_insert_self ON public.mobile_notification_preferences;
CREATE POLICY mobile_notif_prefs_insert_self
  ON public.mobile_notification_preferences FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND (
      EXISTS (
        SELECT 1 FROM public.memberships m
         WHERE m.user_id = auth.uid()
           AND m.school_id = mobile_notification_preferences.school_id
           AND m.status = 'active'
      )
      OR EXISTS (
        SELECT 1 FROM public.guardians g
         WHERE g.user_id = auth.uid()
           AND g.school_id = mobile_notification_preferences.school_id
      )
      OR EXISTS (
        SELECT 1 FROM public.students s
         WHERE s.user_id = auth.uid()
           AND s.school_id = mobile_notification_preferences.school_id
      )
    )
  );

DROP POLICY IF EXISTS mobile_notif_prefs_update_self ON public.mobile_notification_preferences;
CREATE POLICY mobile_notif_prefs_update_self
  ON public.mobile_notification_preferences FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS mobile_notif_prefs_delete_self ON public.mobile_notification_preferences;
CREATE POLICY mobile_notif_prefs_delete_self
  ON public.mobile_notification_preferences FOR DELETE TO authenticated
  USING (auth.uid() = user_id);
