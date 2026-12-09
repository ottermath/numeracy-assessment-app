-- This schema has been applied to Supabase project yyxediujkygaezpoheci.
-- It is intentionally isolated from the existing English vocabulary tables.
create table if not exists public.numeracy_admins (
 user_id uuid primary key references auth.users(id) on delete cascade,
 added_at timestamptz not null default now()
);
create table if not exists public.numeracy_responses (
 id uuid primary key default gen_random_uuid(),
 participant_type text not null check(participant_type in ('teacher','student')),
 selected_option smallint not null check(selected_option between 1 and 5),
 difficulty text check(difficulty in ('very_easy','easy','normal','hard','very_hard')),
 feedback text not null default '' check(char_length(feedback)<=3000),
 item_version text not null default 'robot_v1' check(item_version='robot_v1'),
 created_at timestamptz not null default now()
);
create index if not exists numeracy_responses_created_idx on public.numeracy_responses(created_at desc);
alter table public.numeracy_admins enable row level security;
alter table public.numeracy_responses enable row level security;
revoke all on public.numeracy_admins from anon,authenticated;
revoke all on public.numeracy_responses from anon,authenticated;
grant select on public.numeracy_admins to authenticated;
grant insert(participant_type,selected_option,difficulty,feedback,item_version) on public.numeracy_responses to anon;
grant select on public.numeracy_responses to authenticated;
create policy "numeracy_admins_self_read" on public.numeracy_admins for select to authenticated using(user_id=(select auth.uid()));
create policy "numeracy_public_submit" on public.numeracy_responses for insert to anon with check(participant_type in ('teacher','student') and selected_option between 1 and 5 and char_length(feedback)<=3000 and item_version='robot_v1');
create policy "numeracy_admin_read_responses" on public.numeracy_responses for select to authenticated using(exists(select 1 from public.numeracy_admins a where a.user_id=(select auth.uid())));
-- After creating a developer Auth user, register their email from the SQL editor:
-- insert into public.numeracy_admins(user_id)
-- select id from auth.users where email='developer@example.com'
-- on conflict (user_id) do nothing;