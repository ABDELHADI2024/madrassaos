-- HTML local : lecture announcements / announcement_targets.
-- Après restore, « anno read » lit announcement_targets et « atargets read »
-- relit announcements. « atargets write » est FOR ALL et relit aussi
-- announcements. PostgreSQL lève 42P17.
-- 20260831161504 ne peut pas se rejouer (policies déjà présentes).
-- 20260831161318 ne réécrit que atargets write, toujours récursif en SELECT.
-- Correctif additif local et limité : mêmes lectures membres / famille,
-- sans sous-requête croisée. Aucune application distante.

DROP POLICY IF EXISTS "anno read" ON public.announcements;
CREATE POLICY "anno read"
  ON public.announcements
  FOR SELECT
  TO authenticated
  USING (
    public.is_school_member(school_id)
    OR (
      target = 'all'
      AND EXISTS (
        SELECT 1
        FROM public.students s
        WHERE s.school_id = announcements.school_id
          AND (
            s.parent_user_id = (SELECT auth.uid())
            OR s.user_id = (SELECT auth.uid())
          )
      )
    )
    OR EXISTS (
      SELECT 1
      FROM public.announcement_targets t
      JOIN public.students s ON s.class_id = t.class_id
      WHERE t.announcement_id = announcements.id
        AND t.school_id = announcements.school_id
        AND (
          s.parent_user_id = (SELECT auth.uid())
          OR s.user_id = (SELECT auth.uid())
        )
    )
  );

DROP POLICY IF EXISTS "atargets read" ON public.announcement_targets;
CREATE POLICY "atargets read"
  ON public.announcement_targets
  FOR SELECT
  TO authenticated
  USING (
    public.is_school_member(school_id)
    OR EXISTS (
      SELECT 1
      FROM public.students s
      WHERE s.class_id = announcement_targets.class_id
        AND s.school_id = announcement_targets.school_id
        AND (
          s.parent_user_id = (SELECT auth.uid())
          OR s.user_id = (SELECT auth.uid())
        )
    )
  );

DROP POLICY IF EXISTS "atargets write" ON public.announcement_targets;
CREATE POLICY "atargets insert"
  ON public.announcement_targets
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.is_school_member(school_id)
    AND public.is_staff_member()
  );
CREATE POLICY "atargets update"
  ON public.announcement_targets
  FOR UPDATE
  TO authenticated
  USING (
    public.is_school_member(school_id)
    AND public.is_staff_member()
  )
  WITH CHECK (
    public.is_school_member(school_id)
    AND public.is_staff_member()
  );
CREATE POLICY "atargets delete"
  ON public.announcement_targets
  FOR DELETE
  TO authenticated
  USING (
    public.is_school_member(school_id)
    AND public.is_staff_member()
  );
