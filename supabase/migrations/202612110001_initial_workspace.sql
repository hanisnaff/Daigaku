-- Daigaku initial account-owned workspace schema.
-- Apply through Supabase migrations only after reviewing the migration in this branch.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My workspace' check (char_length(name) between 1 and 80),
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.semesters (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  start_date date,
  end_date date,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  unique (id, user_id),
  check (start_date is null or end_date is null or end_date >= start_date)
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  semester_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  code text,
  credits numeric(5,2) not null default 0 check (credits >= 0 and credits <= 100),
  marks_obtained numeric(8,2),
  marks_total numeric(8,2),
  attendance_attended integer not null default 0 check (attendance_attended >= 0),
  attendance_total integer not null default 0 check (attendance_total >= 0),
  color text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (semester_id, user_id) references public.semesters(id, user_id) on delete cascade,
  unique (id, workspace_id, user_id),
  check (attendance_attended <= attendance_total),
  check ((marks_obtained is null and marks_total is null) or (marks_obtained >= 0 and marks_total > 0 and marks_obtained <= marks_total))
);

create table if not exists public.planner_tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid,
  title text not null check (char_length(title) between 1 and 180),
  description text not null default '',
  due_at timestamptz,
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  status text not null default 'todo' check (status in ('todo','in_progress','done','archived')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (subject_id, workspace_id, user_id) references public.subjects(id, workspace_id, user_id) on delete set null (subject_id)
);

create table if not exists public.planner_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  description text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  check (ends_at is null or ends_at >= starts_at)
);

create table if not exists public.study_resources (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid,
  title text not null check (char_length(title) between 1 and 180),
  resource_type text not null default 'link' check (resource_type in ('link','file','note','video','book','other')),
  url text,
  storage_path text,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (subject_id, workspace_id, user_id) references public.subjects(id, workspace_id, user_id) on delete set null (subject_id),
  check (url is null or char_length(url) <= 2048)
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid,
  started_at timestamptz not null default now(),
  duration_minutes integer not null check (duration_minutes between 1 and 1440),
  notes text not null default '',
  created_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (subject_id, workspace_id, user_id) references public.subjects(id, workspace_id, user_id) on delete set null (subject_id)
);

create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  frequency text not null default 'daily' check (frequency in ('daily','weekly')),
  target_per_week integer not null default 7 check (target_per_week between 1 and 7),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  unique (id, workspace_id, user_id)
);

create table if not exists public.habit_logs (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid not null references public.habits(id) on delete cascade,
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  logged_on date not null default current_date,
  completed boolean not null default true,
  created_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (habit_id, workspace_id, user_id) references public.habits(id, workspace_id, user_id) on delete cascade,
  unique (habit_id, logged_on)
);

create table if not exists public.custom_trackers (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  description text not null default '',
  schema jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  unique (id, workspace_id, user_id)
);

create table if not exists public.tracker_entries (
  id uuid primary key default gen_random_uuid(),
  tracker_id uuid not null references public.custom_trackers(id) on delete cascade,
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_date date not null default current_date,
  values jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (tracker_id, workspace_id, user_id) references public.custom_trackers(id, workspace_id, user_id) on delete cascade
);

create table if not exists public.flashcard_decks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid,
  title text not null check (char_length(title) between 1 and 140),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (workspace_id, user_id) references public.workspaces(id, user_id) on delete cascade,
  foreign key (subject_id, workspace_id, user_id) references public.subjects(id, workspace_id, user_id) on delete set null (subject_id),
  unique (id, user_id)
);

create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 4000),
  back text not null check (char_length(back) between 1 and 8000),
  due_at timestamptz,
  interval_days integer not null default 0 check (interval_days >= 0),
  ease_factor numeric(4,2) not null default 2.5 check (ease_factor between 1.3 and 3.0),
  repetitions integer not null default 0 check (repetitions >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (deck_id, user_id) references public.flashcard_decks(id, user_id) on delete cascade
);

create index if not exists semesters_workspace_idx on public.semesters(user_id, workspace_id);
create index if not exists subjects_semester_idx on public.subjects(user_id, semester_id);
create index if not exists tasks_due_idx on public.planner_tasks(user_id, due_at) where status <> 'done';
create index if not exists events_start_idx on public.planner_events(user_id, starts_at);
create index if not exists resources_subject_idx on public.study_resources(user_id, subject_id);
create index if not exists sessions_started_idx on public.study_sessions(user_id, started_at desc);
create index if not exists habit_logs_date_idx on public.habit_logs(user_id, logged_on desc);
create index if not exists tracker_entries_date_idx on public.tracker_entries(user_id, entry_date desc);
create index if not exists flashcards_due_idx on public.flashcards(user_id, due_at);

-- All workspace records are private to the authenticated owner.
do $$
declare t text;
begin
  foreach t in array array['profiles','workspaces','semesters','subjects','planner_tasks','planner_events','study_resources','study_sessions','habits','habit_logs','custom_trackers','tracker_entries','flashcard_decks','flashcards']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

create policy "profiles_select_own" on public.profiles for select to authenticated using (user_id = (select auth.uid()));
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (user_id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

do $$
declare t text;
begin
  foreach t in array array['workspaces','semesters','subjects','planner_tasks','planner_events','study_resources','study_sessions','habits','habit_logs','custom_trackers','tracker_entries','flashcard_decks','flashcards']
  loop
    execute format('create policy %I on public.%I for select to authenticated using (user_id = (select auth.uid()))', t || '_select_own', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (user_id = (select auth.uid()))', t || '_insert_own', t);
    execute format('create policy %I on public.%I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t || '_update_own', t);
    execute format('create policy %I on public.%I for delete to authenticated using (user_id = (select auth.uid()))', t || '_delete_own', t);
  end loop;
end $$;

do $$
declare t text;
begin
  foreach t in array array['profiles','workspaces','semesters','subjects','planner_tasks','planner_events','study_resources','habits','custom_trackers','tracker_entries','flashcard_decks','flashcards']
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- Create a private bucket. Storage policies restrict each object to its owner folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('daigaku-private', 'daigaku-private', false, 52428800, array['application/pdf','image/png','image/jpeg','image/webp','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

create policy "daigaku_storage_read_own" on storage.objects for select to authenticated
using (bucket_id = 'daigaku-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "daigaku_storage_insert_own" on storage.objects for insert to authenticated
with check (bucket_id = 'daigaku-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "daigaku_storage_update_own" on storage.objects for update to authenticated
using (bucket_id = 'daigaku-private' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'daigaku-private' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "daigaku_storage_delete_own" on storage.objects for delete to authenticated
using (bucket_id = 'daigaku-private' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Create a starter profile and workspace after signup; never trust editable metadata for authorization.
create or replace function public.handle_new_daigaku_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (user_id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (user_id) do nothing;
  insert into public.workspaces (user_id, name)
  values (new.id, 'My workspace');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_daigaku on auth.users;
create trigger on_auth_user_created_daigaku
after insert on auth.users
for each row execute procedure public.handle_new_daigaku_user();

-- Backfill a private workspace for accounts that existed before this migration.
insert into public.profiles (user_id, display_name)
select id, coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name')
from auth.users
on conflict (user_id) do nothing;

insert into public.workspaces (user_id, name)
select u.id, 'My workspace'
from auth.users u
where not exists (select 1 from public.workspaces w where w.user_id = u.id);

grant usage on schema public to authenticated;
