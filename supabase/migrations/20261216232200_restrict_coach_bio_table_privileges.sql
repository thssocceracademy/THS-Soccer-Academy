-- RLS does not protect TRUNCATE. Preserve existing SELECT/INSERT/UPDATE policies.
REVOKE TRUNCATE, REFERENCES, TRIGGER, DELETE ON TABLE public.academy_coach_bios FROM authenticated;
