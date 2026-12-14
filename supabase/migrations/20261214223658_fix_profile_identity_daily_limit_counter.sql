create or replace function public.consume_profile_identity_change()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_count integer;
  v_today date := (timezone('utc', now()))::date;
begin
  if v_user_id is null then
    raise exception 'You must be signed in to change your profile.';
  end if;
  insert into public.profile_identity_change_limits(user_id, change_date, change_count)
  values (v_user_id, v_today, 1)
  on conflict (user_id, change_date)
  do update set change_count = public.profile_identity_change_limits.change_count + 1
  where public.profile_identity_change_limits.change_count < 2
  returning change_count into v_count;
  if v_count is null then
    raise exception 'You have reached the limit of two name or username changes today. Try again tomorrow.';
  end if;
  return 2 - v_count;
end;
$$;
