create table if not exists public.profile_identity_change_limits (
  user_id uuid not null references auth.users(id) on delete cascade,
  change_date date not null default (timezone('utc', now())::date),
  change_count integer not null default 0 check (change_count between 0 and 2),
  primary key (user_id, change_date)
);
alter table public.profile_identity_change_limits enable row level security;
revoke all on public.profile_identity_change_limits from anon, authenticated;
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
  on conflict (user_id, change_date) do nothing;

  update public.profile_identity_change_limits
  set change_count = change_count + 1
  where user_id = v_user_id and change_date = v_today and change_count < 2
  returning change_count into v_count;

  if v_count is null then
    raise exception 'You have reached the limit of two name or username changes today. Try again tomorrow.';
  end if;
  return 2 - v_count;
end;
$$;
revoke all on function public.consume_profile_identity_change() from public, anon;
grant execute on function public.consume_profile_identity_change() to authenticated;
