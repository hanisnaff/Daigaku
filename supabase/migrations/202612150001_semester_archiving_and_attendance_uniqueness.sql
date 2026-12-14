alter table public.semesters
  add column if not exists is_archived boolean not null default false;

alter table public.semesters
  drop constraint if exists semesters_archived_not_active_check;
alter table public.semesters
  add constraint semesters_archived_not_active_check check (not (is_archived and is_active));

create unique index if not exists semesters_one_active_per_workspace_idx
  on public.semesters(user_id, workspace_id)
  where is_active = true and is_archived = false;

create unique index if not exists attendance_entries_one_course_per_day_idx
  on public.attendance_entries(subject_id, class_date);
