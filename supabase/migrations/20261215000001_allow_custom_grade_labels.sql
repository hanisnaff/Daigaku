-- Allow each workspace to define its own grade labels.
-- The app validates a grade against the workspace's saved scale; keep a bounded text value in the DB.
alter table public.subjects drop constraint if exists subjects_grade_check;
alter table public.subjects add constraint subjects_grade_check
  check (grade is null or (char_length(grade) between 1 and 12));
