-- Record whether each waitlist signup is a student, landlord, or someone else.
-- Existing rows were all students (the old form required a .edu email).
alter table public.waitlist
  add column if not exists role text not null default 'student'
  check (role in ('student', 'landlord', 'other'));
