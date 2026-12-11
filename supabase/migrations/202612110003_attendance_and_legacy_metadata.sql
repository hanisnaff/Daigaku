alter table public.habits add column if not exists metadata jsonb not null default '{}'::jsonb;

create table if not exists public.attendance_entries (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid not null,
  class_date date not null,
  status text not null check (status in ('present','absent')),
  created_at timestamptz not null default now(),
  foreign key (workspace_id,user_id) references public.workspaces(id,user_id) on delete cascade,
  foreign key (subject_id,workspace_id,user_id) references public.subjects(id,workspace_id,user_id) on delete cascade
);
create index if not exists attendance_entries_subject_date_idx on public.attendance_entries(subject_id,class_date desc);
create index if not exists attendance_entries_owner_idx on public.attendance_entries(user_id,workspace_id,class_date desc);
alter table public.attendance_entries enable row level security;
grant select,insert,update,delete on public.attendance_entries to authenticated;
create policy attendance_entries_select_own on public.attendance_entries for select to authenticated using (user_id=(select auth.uid()));
create policy attendance_entries_insert_own on public.attendance_entries for insert to authenticated with check (user_id=(select auth.uid()));
create policy attendance_entries_update_own on public.attendance_entries for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy attendance_entries_delete_own on public.attendance_entries for delete to authenticated using (user_id=(select auth.uid()));
