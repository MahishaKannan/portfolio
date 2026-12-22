import { useEffect, useState } from "react";
import bundled from "@shared/profile.js";

// Content comes from the backend (/api/profile). The bundled copy renders instantly
// and is kept if the API is unreachable (e.g. static hosting without the server).
export function useProfile() {
  const [profile, setProfile] = useState(bundled);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/profile", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((p) => p?.name && setProfile(p))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return profile;
}
