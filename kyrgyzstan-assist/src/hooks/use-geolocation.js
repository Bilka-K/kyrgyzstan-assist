import { useEffect, useState } from "react";

export function useGeolocation(autoStart = true) {
  const [state, setState] = useState({ coords: null, loading: autoStart, error: null });

  const fetchLocation = () => {
    if (!("geolocation" in navigator)) {
      setState({ coords: null, loading: false, error: "Геолокация недоступна" });
      return;
    }
    setState((s) => ({ ...s, loading: true, error: null }));
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setState({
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
  }, [autoStart]);

  return { ...state, refresh: fetchLocation };
}
