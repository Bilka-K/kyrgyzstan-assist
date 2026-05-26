DROP POLICY IF EXISTS "signed in users insert places" ON public.places;
DROP POLICY IF EXISTS "signed in users update places" ON public.places;
DROP POLICY IF EXISTS "signed in users delete places" ON public.places;

CREATE POLICY "signed in users insert places"
ON public.places
FOR INSERT
TO authenticated
WITH CHECK ((select auth.role()) = 'authenticated');

CREATE POLICY "signed in users update places"
ON public.places
FOR UPDATE
TO authenticated
USING ((select auth.role()) = 'authenticated')
WITH CHECK ((select auth.role()) = 'authenticated');

CREATE POLICY "signed in users delete places"
ON public.places
FOR DELETE
TO authenticated
USING ((select auth.role()) = 'authenticated');

REVOKE EXECUTE ON FUNCTION public.ensure_admin() FROM anon;
REVOKE EXECUTE ON FUNCTION public.ensure_admin() FROM authenticated;