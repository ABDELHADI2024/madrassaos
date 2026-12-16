create function public.saas_create_school_draft(
  p_name text, p_code text, p_city text default null, p_email text default null, p_phone text default null
)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
begin
  if auth.uid() is null or not public.is_platform_admin() then
    raise exception 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED' using errcode = '42501';
  end if;
  if p_name is null or char_length(btrim(p_name)) not between 2 and 120
    or p_code is null or p_code !~ '^[a-z0-9-]{2,40}$'
    or char_length(p_city) > 80 or char_length(p_phone) > 40
    or (nullif(btrim(p_email), '') is not null and
      (char_length(p_email) > 254 or p_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')) then
    raise exception 'SCHOOL_DRAFT_INVALID' using errcode = '22023';
  end if;
  insert into public.schools
    (name, official_name, commercial_name, slug, code, city, email, phone, status, is_active, enabled_modules)
  values (btrim(p_name), btrim(p_name), btrim(p_name), p_code, p_code,
    nullif(btrim(p_city), ''), nullif(btrim(p_email), ''), nullif(btrim(p_phone), ''),
    'draft', false, array['M01','M02','M03','M04'])
  returning id into v_id;
  insert into public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  values ('saas', v_id, auth.uid(), 'SAAS_SCHOOL_CREATED', 'school', v_id::text,
    jsonb_build_object('code', p_code, 'status', 'draft', 'result', 'success'));
  return v_id;
end;
$$;
revoke all on function public.saas_create_school_draft(text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.saas_create_school_draft(text,text,text,text,text) to authenticated;
