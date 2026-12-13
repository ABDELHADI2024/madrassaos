-- SF003-L05 (additif) : autorisations individuelles par affectation (cumul de rôles inclus).
-- individual_permissions : permissions accordées en plus du rôle.
-- denied_permissions : permissions retirées individuellement (prioritaires, comme les refus de rôle).

alter table public.memberships
  add column if not exists individual_permissions text[] not null default '{}',
  add column if not exists denied_permissions text[] not null default '{}';

comment on column public.memberships.individual_permissions is 'SF003-L05: permissions accordées individuellement à cette affectation (en plus du rôle).';
comment on column public.memberships.denied_permissions is 'SF003-L05: permissions retirées individuellement à cette affectation (prioritaires).';
