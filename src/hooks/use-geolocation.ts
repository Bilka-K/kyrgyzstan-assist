import { useEffect, useState } from "react";

export interface GeoState {
  coords: { lat: number; lng: number } | null;
  loading: boolean;
  error: string | null;
}

export function useGeolocation(autoStart = true): GeoState & { refresh: () => void } {
  const [state, setState] = useState<GeoState>({ coords: null, loading: autoStart, error: null });

  const fetchLocation = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setState({ coords: null, loading: false, error: "Геолокация недоступна" });
      return;
    }
    setState((s) => ({ ...s, loading: true, error: null }));
    navigator.geolocation.getCurrentPosition(
      (pos) => setState({
        coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        loading: false,
        error: null,
      }),
      (err) => setState({ coords: null, loading: false, error: err.message }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  useEffect(() => {
    if (autoStart) fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  return { ...state, refresh: fetchLocation };
}
