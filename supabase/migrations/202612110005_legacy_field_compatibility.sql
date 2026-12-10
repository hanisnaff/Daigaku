alter table public.semesters add column if not exists credits numeric(5,2) not null default 0 check (credits >= 0 and credits <= 500);
alter table public.subjects add column if not exists teacher text;
alter table public.planner_tasks add column if not exists task_type text not null default 'task';
alter table public.planner_events add column if not exists event_type text not null default 'event';
alter table public.study_resources add column if not exists metadata jsonb not null default '{}'::jsonb;
