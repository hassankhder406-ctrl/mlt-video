-- بصمتك: one row per fingerprint
create table if not exists public.prints (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 40),
  pledge text not null check (pledge in ('walk','sugar','check','other')),
  pledge_text text not null check (char_length(pledge_text) between 2 and 120),
  created_at timestamptz not null default now()
);
alter table public.prints enable row level security;
drop policy if exists "anyone can add a print" on public.prints;
create policy "anyone can add a print" on public.prints for insert to anon, authenticated with check (true);
drop policy if exists "anyone can read prints" on public.prints;
create policy "anyone can read prints" on public.prints for select to anon, authenticated using (true);
grant usage on schema public to anon, authenticated;
grant select, insert on public.prints to anon, authenticated;

-- phone alert to the organizer through ntfy (sent from the database, not the browser)
create extension if not exists pg_net with schema extensions;
create or replace function public.notify_new_print() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform net.http_post(
    url := 'https://ntfy.sh/',
    body := jsonb_build_object(
      'topic', 'galala-mlt-basmatak-alerts-7c41e9',
      'title', 'بصمة جديدة #' || new.id,
      'message', new.name || ' — ' || new.pledge_text,
      'tags', jsonb_build_array('point_up')),
    headers := '{"Content-Type":"application/json"}'::jsonb);
  return new;
end $$;
drop trigger if exists on_new_print on public.prints;
create trigger on_new_print after insert on public.prints for each row execute function public.notify_new_print();
