begin;

create table public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (char_length(btrim(name)) between 1 and 80),
  created_at timestamptz not null default now()
);

create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  front text not null
    check (char_length(btrim(front)) between 1 and 200),
  back text not null
    check (char_length(btrim(back)) between 1 and 200),
  box integer not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index cards_deck_study_order
  on public.cards (deck_id, box, created_at, id);

alter table public.decks enable row level security;
alter table public.cards enable row level security;

-- This no-login MVP deliberately has no browser-facing table policies.
-- The server's secret key assumes service_role and bypasses RLS.
revoke all on table public.decks, public.cards from anon, authenticated;
grant select, insert, update, delete
  on table public.decks, public.cards to service_role;

commit;
