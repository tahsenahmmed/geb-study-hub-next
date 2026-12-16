create extension if not exists pgcrypto;

create table if not exists public.study_courses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  description text not null default '',
  color text not null default '#8b8b8b',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.study_folders (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.study_courses(id) on delete cascade,
  parent_id uuid references public.study_folders(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  created_at timestamptz not null default now()
);

create table if not exists public.study_files (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.study_courses(id) on delete set null,
  folder_id uuid references public.study_folders(id) on delete set null,
  file_name text not null check (char_length(trim(file_name)) between 1 and 255),
  object_key text not null unique,
  content_type text not null default 'application/octet-stream',
  size_bytes bigint not null check (size_bytes >= 0),
  created_at timestamptz not null default now()
);

create index if not exists study_courses_owner_idx on public.study_courses(owner_id, created_at desc);
create index if not exists study_folders_owner_course_idx on public.study_folders(owner_id, course_id);
create index if not exists study_files_owner_created_idx on public.study_files(owner_id, created_at desc);
create index if not exists study_files_course_idx on public.study_files(course_id);
create index if not exists study_files_folder_idx on public.study_files(folder_id);

create or replace function public.set_study_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists study_courses_updated_at on public.study_courses;
create trigger study_courses_updated_at before update on public.study_courses
for each row execute function public.set_study_updated_at();

alter table public.study_courses enable row level security;
alter table public.study_folders enable row level security;
alter table public.study_files enable row level security;

drop policy if exists "Owners manage their courses" on public.study_courses;
create policy "Owners manage their courses" on public.study_courses
for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

drop policy if exists "Owners manage their folders" on public.study_folders;
create policy "Owners manage their folders" on public.study_folders
for all to authenticated using (owner_id = auth.uid()) with check (
  owner_id = auth.uid()
  and (course_id is null or exists (
    select 1 from public.study_courses c where c.id = course_id and c.owner_id = auth.uid()
  ))
);

drop policy if exists "Owners manage their file metadata" on public.study_files;
create policy "Owners manage their file metadata" on public.study_files
for all to authenticated using (owner_id = auth.uid()) with check (
  owner_id = auth.uid()
  and (course_id is null or exists (
    select 1 from public.study_courses c where c.id = course_id and c.owner_id = auth.uid()
  ))
  and (folder_id is null or exists (
    select 1 from public.study_folders f where f.id = folder_id and f.owner_id = auth.uid()
  ))
);

grant select, insert, update, delete on public.study_courses to authenticated;
grant select, insert, update, delete on public.study_folders to authenticated;
grant select, insert, update, delete on public.study_files to authenticated;
