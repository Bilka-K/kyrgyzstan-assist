import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { MedicalPlace, PlaceCategory } from "@/types";

function mapRow(r: {
  id: string; name: string; category: PlaceCategory; address: string; phone: string;
  lat: number; lng: number; city: string; open_now: boolean; hours: string;
}): MedicalPlace {
  return {
    id: r.id, name: r.name, category: r.category, address: r.address, phone: r.phone,
    lat: r.lat, lng: r.lng, city: r.city, openNow: r.open_now, hours: r.hours,
  };
}

export function usePlaces() {
  const [places, setPlaces] = useState<MedicalPlace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("places")
      .select("*")
      .order("name", { ascending: true });
    if (error) { setError(error.message); setLoading(false); return; }
    setPlaces((data ?? []).map(mapRow));
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return { places, loading, error, reload: load };
}