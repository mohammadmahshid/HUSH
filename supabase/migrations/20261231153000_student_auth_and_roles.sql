create type public.app_role as enum ('student', 'counselor', 'admin');
revoke all on type public.app_role from public, anon, authenticated;
grant usage on type public.app_role to authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Student'
    check (char_length(display_name) between 1 and 120),
  role public.app_role not null default 'student',
  created_at timestamptz not null default now()
);

create table public.counselor_student_assignments (
  student_id uuid not null references public.profiles (id) on delete cascade,
  counselor_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (student_id, counselor_id),
  check (student_id <> counselor_id)
);

create index counselor_student_assignments_counselor_idx
  on public.counselor_student_assignments (counselor_id);

create or replace function public.current_app_role()
returns public.app_role
language sql
stable
security definer
set search_path = ''
as $$
  select profile.role
  from public.profiles as profile
  where profile.id = (select auth.uid())
$$;

revoke all on function public.current_app_role() from public;
grant execute on function public.current_app_role() to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
      'Student'
    ),
    'student'
  );
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public;
grant execute on function public.handle_new_user() to supabase_auth_admin;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.counselor_student_assignments enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (display_name) on table public.profiles to authenticated;

revoke all on table public.counselor_student_assignments from anon, authenticated;
grant select, insert, delete on table public.counselor_student_assignments to authenticated;

create policy "Profiles are visible only to owners, admins, and assigned pairs"
  on public.profiles
  for select
  to authenticated
  using (
    id = (select auth.uid())
    or (select public.current_app_role()) = 'admin'
    or exists (
      select 1
      from public.counselor_student_assignments as assignment
      where (
        assignment.student_id = public.profiles.id
        and assignment.counselor_id = (select auth.uid())
      ) or (
        assignment.counselor_id = public.profiles.id
        and assignment.student_id = (select auth.uid())
      )
    )
  );

create policy "Students can update their own display name"
  on public.profiles
  for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "Users can view only their own counselor assignments"
  on public.counselor_student_assignments
  for select
  to authenticated
  using (
    student_id = (select auth.uid())
    or counselor_id = (select auth.uid())
    or (select public.current_app_role()) = 'admin'
  );

create policy "Admins can create counselor assignments"
  on public.counselor_student_assignments
  for insert
  to authenticated
  with check ((select public.current_app_role()) = 'admin');

create policy "Admins can remove counselor assignments"
  on public.counselor_student_assignments
  for delete
  to authenticated
  using ((select public.current_app_role()) = 'admin');

create or replace function public.set_user_role(
  target_user_id uuid,
  new_role public.app_role
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select public.current_app_role()) is distinct from 'admin'::public.app_role then
    raise exception 'Only administrators can change roles'
      using errcode = '42501';
  end if;

  if new_role <> 'admin'::public.app_role
    and exists (
      select 1
      from public.profiles
      where id = target_user_id and role = 'admin'::public.app_role
    )
    and (select count(*) from public.profiles where role = 'admin'::public.app_role) <= 1
  then
    raise exception 'The last administrator cannot be demoted'
      using errcode = '42501';
  end if;

  update public.profiles
  set role = new_role
  where id = target_user_id;

  if not found then
    raise exception 'Profile not found';
  end if;
end;
$$;

create or replace function public.assign_counselor(
  target_student_id uuid,
  target_counselor_id uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select public.current_app_role()) is distinct from 'admin'::public.app_role then
    raise exception 'Only administrators can assign counselors'
      using errcode = '42501';
  end if;

  if not exists (
    select 1
    from public.profiles
    where id = target_student_id and role = 'student'::public.app_role
  ) then
    raise exception 'Student profile not found';
  end if;

  if not exists (
    select 1
    from public.profiles
    where id = target_counselor_id and role = 'counselor'::public.app_role
  ) then
    raise exception 'Counselor profile not found';
  end if;

  insert into public.counselor_student_assignments (student_id, counselor_id)
  values (target_student_id, target_counselor_id)
  on conflict (student_id, counselor_id) do nothing;
end;
$$;

revoke all on function public.set_user_role(uuid, public.app_role) from public;
revoke all on function public.assign_counselor(uuid, uuid) from public;
grant execute on function public.set_user_role(uuid, public.app_role) to authenticated;
grant execute on function public.assign_counselor(uuid, uuid) to authenticated;
