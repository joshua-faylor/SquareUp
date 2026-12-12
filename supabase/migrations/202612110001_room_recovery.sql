-- Temporary, server-only room recovery. The browser must never receive the service role key.
create table if not exists public.room_recovery (
  room_id uuid primary key,
  room_code text not null unique check (room_code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  schema_version integer not null,
  content_version text not null,
  snapshot jsonb not null,
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  lease_expires_at timestamptz not null,
  expires_at timestamptz not null
);

create table if not exists public.room_members (
  player_id uuid primary key,
  room_id uuid not null references public.room_recovery(room_id) on delete cascade,
  token_hash text not null check (token_hash ~ '^[0-9a-f]{64}$'),
  join_order smallint not null check (join_order between 0 and 7),
  expires_at timestamptz not null,
  unique (room_id, join_order)
);

create table if not exists public.room_tombstones (
  room_id uuid primary key,
  room_code text not null,
  invalidated_at timestamptz not null default now(),
  expires_at timestamptz not null
);

alter table public.room_recovery enable row level security;
alter table public.room_members enable row level security;
alter table public.room_tombstones enable row level security;

revoke all on public.room_recovery, public.room_members, public.room_tombstones from anon, authenticated;
grant select, insert, update, delete on public.room_recovery, public.room_members, public.room_tombstones to service_role;

create or replace function public.squareup_save_room_snapshot(
  p_room_id uuid,
  p_room_code text,
  p_schema_version integer,
  p_content_version text,
  p_snapshot jsonb,
  p_expected_revision bigint,
  p_lease_expires_at timestamptz,
  p_expires_at timestamptz
) returns bigint
language plpgsql
security invoker
set search_path = public
as $$
declare
  next_revision bigint;
begin
  insert into public.room_recovery (
    room_id, room_code, schema_version, content_version, snapshot, revision,
    updated_at, lease_expires_at, expires_at
  ) values (
    p_room_id, p_room_code, p_schema_version, p_content_version, p_snapshot, 1,
    now(), p_lease_expires_at, p_expires_at
  )
  on conflict (room_id) do update set
    room_code = excluded.room_code,
    schema_version = excluded.schema_version,
    content_version = excluded.content_version,
    snapshot = excluded.snapshot,
    revision = public.room_recovery.revision + 1,
    updated_at = now(),
    lease_expires_at = excluded.lease_expires_at,
    expires_at = excluded.expires_at
  where public.room_recovery.revision = p_expected_revision
  returning revision into next_revision;

  if next_revision is null then
    raise exception 'stale SquareUp recovery revision';
  end if;
  return next_revision;
end;
$$;

revoke all on function public.squareup_save_room_snapshot(uuid, text, integer, text, jsonb, bigint, timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.squareup_save_room_snapshot(uuid, text, integer, text, jsonb, bigint, timestamptz, timestamptz) to service_role;

create index if not exists room_recovery_expiry_idx on public.room_recovery (expires_at);
create index if not exists room_members_expiry_idx on public.room_members (expires_at);
create index if not exists room_tombstones_expiry_idx on public.room_tombstones (expires_at);
