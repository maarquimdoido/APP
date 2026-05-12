-- Promote an existing authenticated user to admin.
-- Replace the email below with the real admin email.

update public.profiles
set role = 'admin',
    updated_at = timezone('utc', now())
where id = (
  select id
  from auth.users
  where email = 'admin@pulse.finance'
  limit 1
);

-- Check result
select
  u.email,
  p.id,
  p.full_name,
  p.role,
  p.created_at,
  p.updated_at
from public.profiles p
join auth.users u on u.id = p.id
where p.role = 'admin';
