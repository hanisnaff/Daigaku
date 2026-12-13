-- Daigaku timetable and reminder features.
create table if not exists public.timetable_entries (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid,
  title text not null check (char_length(title) between 1 and 140),
  day_of_week smallint not null check (day_of_week between 0 and 6),
  starts_at time not null,
  ends_at time not null,
  location text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id,user_id) references public.workspaces(id,user_id) on delete cascade,
  foreign key (subject_id,workspace_id,user_id) references public.subjects(id,workspace_id,user_id) on delete set null (subject_id),
  check (ends_at > starts_at)
);
create index if not exists timetable_entries_owner_day_idx on public.timetable_entries(user_id,workspace_id,day_of_week,starts_at);
alter table public.timetable_entries enable row level security;
grant select,insert,update,delete on public.timetable_entries to authenticated;
create policy "timetable_entries_select_own" on public.timetable_entries for select to authenticated using (user_id=(select auth.uid()));
create policy "timetable_entries_insert_own" on public.timetable_entries for insert to authenticated with check (user_id=(select auth.uid()));
create policy "timetable_entries_update_own" on public.timetable_entries for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy "timetable_entries_delete_own" on public.timetable_entries for delete to authenticated using (user_id=(select auth.uid()));
create trigger set_updated_at before update on public.timetable_entries for each row execute function public.set_updated_at();

create table if not exists public.workspace_reminders (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  body text not null default '',
  remind_at timestamptz not null,
  dismissed_at timestamptz,
  notified_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (workspace_id,user_id) references public.workspaces(id,user_id) on delete cascade
);
create index if not exists workspace_reminders_due_idx on public.workspace_reminders(user_id,remind_at) where dismissed_at is null;
alter table public.workspace_reminders enable row level security;
grant select,insert,update,delete on public.workspace_reminders to authenticated;
create policy "workspace_reminders_select_own" on public.workspace_reminders for select to authenticated using (user_id=(select auth.uid()));
create policy "workspace_reminders_insert_own" on public.workspace_reminders for insert to authenticated with check (user_id=(select auth.uid()));
create policy "workspace_reminders_update_own" on public.workspace_reminders for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy "workspace_reminders_delete_own" on public.workspace_reminders for delete to authenticated using (user_id=(select auth.uid()));
