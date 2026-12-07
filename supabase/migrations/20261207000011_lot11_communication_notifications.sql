-- LOT-11: Communication, annonces ciblées, modération, préférences et journal de notifications

-- 1. Extend messages for targeted announcements, drafts, expiration & idempotency
ALTER TABLE public.messages
  ADD COLUMN IF NOT EXISTS audience_scope TEXT NOT NULL DEFAULT 'direct' CHECK (audience_scope IN ('direct', 'school', 'class')),
  ADD COLUMN IF NOT EXISTS target_class_id UUID REFERENCES public.classes(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS idempotency_key TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_messages_school_idempotency
  ON public.messages (school_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- 2. Message moderation reports (COM-MSG-03)
CREATE TABLE IF NOT EXISTS public.message_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
  reported_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'dismissed')),
  reviewed_by UUID REFERENCES public.profiles(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.message_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS message_reports_select_scoped ON public.message_reports;
CREATE POLICY message_reports_select_scoped
  ON public.message_reports FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR public.v4_is_management(school_id)
    OR reported_by = auth.uid()
  );

DROP POLICY IF EXISTS message_reports_insert_scoped ON public.message_reports;
CREATE POLICY message_reports_insert_scoped
  ON public.message_reports FOR INSERT TO authenticated
  WITH CHECK (
    reported_by = auth.uid()
    AND public.v4_is_member(school_id)
    AND EXISTS (
      SELECT 1 FROM public.messages m
       WHERE m.id = message_id AND m.school_id = message_reports.school_id
    )
  );

DROP POLICY IF EXISTS message_reports_update_mgmt ON public.message_reports;
CREATE POLICY message_reports_update_mgmt
  ON public.message_reports FOR UPDATE TO authenticated
  USING (public.is_platform_admin() OR public.v4_is_management(school_id))
  WITH CHECK (public.is_platform_admin() OR public.v4_is_management(school_id));

-- 3. Multi-user notification reads & preferences (COM-NTF-04 / COM-NTF-05)
CREATE TABLE IF NOT EXISTS public.notification_reads (
  notification_id UUID NOT NULL REFERENCES public.notifications_log(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (notification_id, user_id)
);

ALTER TABLE public.notification_reads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS notification_reads_own ON public.notification_reads;
CREATE POLICY notification_reads_own
  ON public.notification_reads FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TABLE IF NOT EXISTS public.notification_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('in_app', 'email', 'sms', 'push')),
  category TEXT NOT NULL CHECK (category IN ('absence_late', 'finance_due', 'payment_receipt', 'announcement', 'homework', 'info')),
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, user_id, channel, category)
);

ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS notification_preferences_own ON public.notification_preferences;
CREATE POLICY notification_preferences_own
  ON public.notification_preferences FOR ALL TO authenticated
  USING (
    user_id = auth.uid()
    OR public.is_platform_admin()
    OR public.v4_is_management(school_id)
  )
  WITH CHECK (
    user_id = auth.uid()
    AND public.v4_is_member(school_id)
  );

-- 4. Extend notifications_log for channel, delivery_status, retries & idempotency
ALTER TABLE public.notifications_log
  ADD COLUMN IF NOT EXISTS channel TEXT NOT NULL DEFAULT 'in_app' CHECK (channel IN ('in_app', 'email', 'sms', 'push')),
  ADD COLUMN IF NOT EXISTS delivery_status TEXT NOT NULL DEFAULT 'queued' CHECK (delivery_status IN ('queued', 'sent', 'delivered', 'failed', 'suppressed_opt_out')),
  ADD COLUMN IF NOT EXISTS recipient_user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS retry_count INTEGER NOT NULL DEFAULT 0 CHECK (retry_count >= 0 AND retry_count <= 5),
  ADD COLUMN IF NOT EXISTS idempotency_key TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_notifications_log_school_idempotency
  ON public.notifications_log (school_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- 5. Granular RLS on messages (separate direct messages, school/class announcements, drafts)
DROP POLICY IF EXISTS v3_messages_access ON public.messages;
DROP POLICY IF EXISTS messages_select_scoped ON public.messages;
DROP POLICY IF EXISTS messages_insert_scoped ON public.messages;
DROP POLICY IF EXISTS messages_update_scoped ON public.messages;

CREATE POLICY messages_select_scoped
  ON public.messages FOR SELECT TO authenticated
  USING (
    public.is_platform_admin()
    OR (
      public.v4_is_member(school_id)
      AND (
        sender_user_id = auth.uid()
        OR recipient_user_id = auth.uid()
        OR public.v4_is_management(school_id)
        OR (
          is_announcement = TRUE
          AND status = 'published'
          AND (expires_at IS NULL OR expires_at > NOW())
          AND (
            audience_scope = 'school'
            OR (
              audience_scope = 'class'
              AND target_class_id IS NOT NULL
              AND (
                public.v4_is_office_staff(school_id)
                OR public.v4_teacher_can(school_id, target_class_id, NULL)
                OR EXISTS (
                  SELECT 1 FROM public.enrollments e
                   WHERE e.school_id = messages.school_id
                     AND e.class_id = messages.target_class_id
                     AND e.status IN ('enrolled', 'active')
                     AND (public.is_student_self(e.student_id) OR public.is_parent_of_student(e.student_id))
                )
              )
            )
          )
        )
      )
    )
  );

CREATE POLICY messages_insert_scoped
  ON public.messages FOR INSERT TO authenticated
  WITH CHECK (
    public.is_platform_admin()
    OR (
      public.v4_is_member(school_id)
      AND sender_user_id = auth.uid()
      AND (
        (is_announcement = FALSE AND recipient_user_id IS NOT NULL)
        OR (is_announcement = TRUE AND public.v4_has_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin','secretary','teacher']))
      )
    )
  );

CREATE POLICY messages_update_scoped
  ON public.messages FOR UPDATE TO authenticated
  USING (
    public.is_platform_admin()
    OR recipient_user_id = auth.uid()
    OR (sender_user_id = auth.uid() AND status = 'draft')
    OR public.v4_is_management(school_id)
  )
  WITH CHECK (
    public.is_platform_admin()
    OR recipient_user_id = auth.uid()
    OR sender_user_id = auth.uid()
    OR public.v4_is_management(school_id)
  );
