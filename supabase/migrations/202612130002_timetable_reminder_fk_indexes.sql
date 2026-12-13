-- Cover timetable and reminder ownership/subject foreign keys.
create index if not exists timetable_entries_workspace_user_fk_idx on public.timetable_entries(workspace_id,user_id);
create index if not exists timetable_entries_subject_fk_idx on public.timetable_entries(subject_id,workspace_id,user_id);
create index if not exists workspace_reminders_workspace_user_fk_idx on public.workspace_reminders(workspace_id,user_id);
