-- Private Supabase Storage bucket for the GEB Study Hub Cloud Library.
-- Object keys are scoped by the authenticated user's UUID as the first path segment.

insert into storage.buckets (id, name, public, file_size_limit)
values ('study-library', 'study-library', false, 52428800)
on conflict (id) do update
set public = false,
    file_size_limit = 52428800;

drop policy if exists "GEB users read their own library objects" on storage.objects;
create policy "GEB users read their own library objects"
on storage.objects for select
to authenticated
using (
  bucket_id = 'study-library'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "GEB users upload to their own library" on storage.objects;
create policy "GEB users upload to their own library"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'study-library'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "GEB users delete their own library objects" on storage.objects;
create policy "GEB users delete their own library objects"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'study-library'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
