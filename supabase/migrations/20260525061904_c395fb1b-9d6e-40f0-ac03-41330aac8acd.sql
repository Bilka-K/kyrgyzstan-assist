
-- Auto-grant admin role to every new signup (simplified admin per user request)
create or replace function public.grant_admin_on_signup()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_roles (user_id, role)
  values (new.id, 'admin')
  on conflict (user_id, role) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_grant_admin on auth.users;
create trigger on_auth_user_created_grant_admin
  after insert on auth.users
  for each row execute function public.grant_admin_on_signup();

-- Backfill existing users
insert into public.user_roles (user_id, role)
select id, 'admin'::app_role from auth.users
on conflict (user_id, role) do nothing;
