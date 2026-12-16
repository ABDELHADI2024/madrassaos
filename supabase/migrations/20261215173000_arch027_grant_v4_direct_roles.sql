-- SMS-ARCH-027 / M01-BIS T05 (2026-12-15) :
-- v4_direct_roles(uuid,uuid) n'a aucun EXECUTE pour authenticated alors que
-- toutes les fonctions soeurs v4_* l'ont. Les policies delegations (et toute
-- policy appelant v4_direct_roles) echouent en "permission denied" :
-- lignes invisibles pour le proprietaire -> approbation de mandat impossible
-- (verifie en navigateur : DELEGATION_NOT_PENDING a tort, ligne bien pending).
-- Correctif minimal : aligner le grant sur les fonctions v4_* existantes.

GRANT EXECUTE ON FUNCTION public.v4_direct_roles(uuid, uuid) TO authenticated;
