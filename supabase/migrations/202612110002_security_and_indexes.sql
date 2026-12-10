-- Tighten the signup trigger and index owner/relationship lookups used by RLS and foreign keys.
revoke all on function public.handle_new_daigaku_user() from public, anon, authenticated;

create index if not exists workspaces_user_idx on public.workspaces(user_id);
create index if not exists semesters_workspace_user_idx on public.semesters(workspace_id,user_id);
create index if not exists subjects_workspace_user_idx on public.subjects(workspace_id,user_id);
create index if not exists subjects_semester_user_idx on public.subjects(semester_id,user_id);
create index if not exists planner_tasks_workspace_user_idx on public.planner_tasks(workspace_id,user_id);
create index if not exists planner_tasks_subject_scope_idx on public.planner_tasks(subject_id,workspace_id,user_id);
create index if not exists planner_events_workspace_user_idx on public.planner_events(workspace_id,user_id);
create index if not exists study_resources_workspace_user_idx on public.study_resources(workspace_id,user_id);
create index if not exists study_resources_subject_scope_idx on public.study_resources(subject_id,workspace_id,user_id);
create index if not exists study_sessions_workspace_user_idx on public.study_sessions(workspace_id,user_id);
create index if not exists study_sessions_subject_scope_idx on public.study_sessions(subject_id,workspace_id,user_id);
create index if not exists habits_workspace_user_idx on public.habits(workspace_id,user_id);
create index if not exists habit_logs_habit_scope_idx on public.habit_logs(habit_id,workspace_id,user_id);
create index if not exists habit_logs_workspace_user_idx on public.habit_logs(workspace_id,user_id);
create index if not exists custom_trackers_workspace_user_idx on public.custom_trackers(workspace_id,user_id);
create index if not exists tracker_entries_tracker_scope_idx on public.tracker_entries(tracker_id,workspace_id,user_id);
create index if not exists tracker_entries_workspace_user_idx on public.tracker_entries(workspace_id,user_id);
create index if not exists flashcard_decks_workspace_user_idx on public.flashcard_decks(workspace_id,user_id);
create index if not exists flashcard_decks_subject_scope_idx on public.flashcard_decks(subject_id,workspace_id,user_id);
create index if not exists flashcards_deck_user_idx on public.flashcards(deck_id,user_id);

create index if not exists planner_events_user_idx on public.planner_events(user_id);
create index if not exists study_resources_user_idx on public.study_resources(user_id);
create index if not exists study_sessions_user_idx on public.study_sessions(user_id);
create index if not exists habits_user_idx on public.habits(user_id);
create index if not exists habit_logs_user_idx on public.habit_logs(user_id);
create index if not exists custom_trackers_user_idx on public.custom_trackers(user_id);
create index if not exists tracker_entries_user_idx on public.tracker_entries(user_id);
create index if not exists flashcard_decks_user_idx on public.flashcard_decks(user_id);
create index if not exists flashcards_user_idx on public.flashcards(user_id);
