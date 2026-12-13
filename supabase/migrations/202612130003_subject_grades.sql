alter table public.subjects add column if not exists grade text;
alter table public.subjects drop constraint if exists subjects_grade_check;
alter table public.subjects add constraint subjects_grade_check check (grade is null or grade in ('O','A+','A','B+','B','C','P','F'));
