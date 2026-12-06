create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  text text not null,
  rating smallint,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;
revoke all on table public.reviews from anon, authenticated;
grant select, insert on table public.reviews to anon, authenticated;

drop policy if exists "Public can read approved reviews" on public.reviews;
create policy "Public can read approved reviews"
on public.reviews for select
to anon, authenticated
using (status = 'approved');

drop policy if exists "Public can submit pending reviews" on public.reviews;
create policy "Public can submit pending reviews"
on public.reviews for insert
to anon
with check (
  status = 'pending'
  and char_length(trim(name)) between 2 and 60
  and char_length(trim(text)) between 10 and 1200
  and (rating is null or rating between 1 and 5)
);
