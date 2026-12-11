alter table public.subjects add column if not exists attendance_baseline_total integer not null default 0 check (attendance_baseline_total >= 0);
alter table public.subjects add column if not exists attendance_baseline_attended integer not null default 0 check (attendance_baseline_attended >= 0 and attendance_baseline_attended <= attendance_baseline_total);

create or replace function public.refresh_subject_attendance()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare target_subject uuid;
begin
  target_subject := coalesce(new.subject_id, old.subject_id);
  update public.subjects s
  set attendance_total = s.attendance_baseline_total + counts.total_count,
      attendance_attended = s.attendance_baseline_attended + counts.present_count
  from (
    select count(*)::integer as total_count,
           count(*) filter (where status = 'present')::integer as present_count
    from public.attendance_entries
    where subject_id = target_subject
  ) counts
  where s.id = target_subject;
  return null;
end;
$$;

revoke all on function public.refresh_subject_attendance() from public, anon, authenticated;
