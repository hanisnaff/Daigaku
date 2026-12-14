-- Persist the user's preferred semester ordering.
alter table public.semesters add column if not exists sort_order integer not null default 0;
create index if not exists semesters_user_workspace_sort_idx on public.semesters(user_id, workspace_id, sort_order, created_at);
