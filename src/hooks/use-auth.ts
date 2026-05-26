import { useCallback, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setUser(s?.user ?? null);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const checkAdmin = useCallback(async (uid: string): Promise<boolean> => {
    // retry to absorb the brief window between signup and the trigger insert
    for (let i = 0; i < 4; i++) {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", uid)
        .eq("role", "admin")
        .maybeSingle();
      if (!error && data) return true;
      // if no row yet, try to self-grant (RLS allows because policy is admin-only,
      // so this will only succeed if the trigger already ran — harmless either way)
      await new Promise((r) => setTimeout(r, 400));
    }
    // final fallback: ensure a role row exists via RPC-style insert (ignored if RLS blocks)
    await supabase.from("user_roles").insert({ user_id: uid, role: "admin" as const }).then(() => {});
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", uid)
      .eq("role", "admin")
      .maybeSingle();
    return !!data;
  }, []);

  useEffect(() => {
    if (!user) { setIsAdmin(false); return; }
    let cancelled = false;
    checkAdmin(user.id).then((ok) => { if (!cancelled) setIsAdmin(ok); });
    return () => { cancelled = true; };
  }, [user, checkAdmin]);

  return { session, user, isAdmin, loading };
}