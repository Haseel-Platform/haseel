create table public.waitlist(
  id bigint generated always as identity primary key,
  email text not null unique check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email)<=254),
  company text not null check (length(company) between 1 and 120),
  country text check (length(country)<=80),
  job_title text check (length(job_title)<=80),
  created_at timestamptz not null default now());
alter table public.waitlist enable row level security; -- no policies: no public access
revoke all on public.waitlist from anon, authenticated;
create function public.join_waitlist(p_email text,p_company text,p_country text default null,p_title text default null)
returns void language plpgsql security definer set search_path='' as $$
begin
  -- global flood limit
  if (select count(*) from public.waitlist where created_at>now()-interval '1 minute')>=30 then
    raise exception 'rate limited'; end if;
  insert into public.waitlist(email,company,country,job_title)
  values(lower(trim(p_email)),trim(p_company),nullif(trim(p_country),''),nullif(trim(p_title),''))
  on conflict (email) do nothing; -- duplicates look like success, so emails can't be probed
end $$;
revoke all on function public.join_waitlist(text,text,text,text) from public;
grant execute on function public.join_waitlist(text,text,text,text) to anon;
