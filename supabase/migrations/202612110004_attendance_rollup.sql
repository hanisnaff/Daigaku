create or replace function public.refresh_subject_attendance()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare target_subject uuid;
begin
  target_subject := coalesce(new.subject_id, old.subject_id);
  update public.subjects s
  set attendance_total = counts.total_count,
      attendance_attended = counts.present_count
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
drop trigger if exists refresh_subject_attendance_after_change on public.attendance_entries;
create trigger refresh_subject_attendance_after_change
after insert or update or delete on public.attendance_entries
for each row execute function public.refresh_subject_attendance();

-- Existing imported attendance totals remain intact until the first log change.
