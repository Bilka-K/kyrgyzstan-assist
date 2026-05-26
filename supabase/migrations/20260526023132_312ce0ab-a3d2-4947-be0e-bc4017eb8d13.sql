DROP POLICY IF EXISTS "admins manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "admins insert places" ON public.places;
DROP POLICY IF EXISTS "admins update places" ON public.places;
DROP POLICY IF EXISTS "admins delete places" ON public.places;

CREATE POLICY "signed in users insert places"
ON public.places
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "signed in users update places"
ON public.places
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "signed in users delete places"
ON public.places
FOR DELETE
TO authenticated
USING (true);

CREATE POLICY "users can add own admin role"
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id AND role = 'admin'::public.app_role);

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM authenticated;