-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 14/15 : delegation-lifecycle.sql
-- Trigger guard_delegation_lifecycle : immutabilité de l’identité, états terminaux.

CREATE FUNCTION public.guard_delegation_lifecycle() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path='' AS $$
BEGIN
 IF TG_OP='UPDATE' THEN
  IF ROW(NEW.school_id,NEW.delegator_user_id,NEW.delegate_user_id,NEW.id) IS DISTINCT FROM ROW(OLD.school_id,OLD.delegator_user_id,OLD.delegate_user_id,OLD.id) THEN RAISE EXCEPTION 'DELEGATION_IDENTITY_IMMUTABLE'; END IF;
  IF OLD.status IN ('revoked','expired') AND NEW IS DISTINCT FROM OLD THEN RAISE EXCEPTION 'DELEGATION_TERMINAL'; END IF;
  IF NEW.status='revoked' AND OLD.status IS DISTINCT FROM NEW.status THEN
   IF auth.uid() IS NULL THEN RAISE EXCEPTION 'DELEGATION_REVOKER_REQUIRED'; END IF;
   NEW.revoked_by := auth.uid();
  END IF;
 ELSE
  IF NEW.status IN ('revoked','expired') THEN RAISE EXCEPTION 'DELEGATION_INVALID_INITIAL_STATUS'; END IF;
 END IF;
 IF NEW.status <> 'revoked' AND NEW.revoked_by IS NOT NULL THEN RAISE EXCEPTION 'DELEGATION_INVALID_REVOKER'; END IF;
 RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.guard_delegation_lifecycle() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER guard_delegation_lifecycle BEFORE INSERT OR UPDATE ON public.delegations FOR EACH ROW EXECUTE FUNCTION public.guard_delegation_lifecycle();
