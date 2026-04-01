import { useState, useRef, useCallback } from 'react';

const USER_AGENT = 'SmartGrow/1.0 (contacto@smartgrow.mx)';
const DEBOUNCE_MS = 500;

interface NominatimResult {
  display_name: string;
  lat: string;
  lon: string;
  address?: {
    municipality?: string;
    city?: string;
    town?: string;
    village?: string;
    state?: string;
    country?: string;
  };
}

export interface GeoSuggestion {
  label: string;
  lat: number;
  lng: number;
}

const cache = new Map<string, any>();

async function nominatimFetch(url: string) {
  if (cache.has(url)) return cache.get(url);
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return null;
  const data = await res.json();
  cache.set(url, data);
  return data;
}

export function useNominatim() {
  const [suggestions, setSuggestions] = useState<GeoSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  const reverseGeocode = useCallback(async (lat: number, lng: number): Promise<string> => {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=es&zoom=10`;
      const data = await nominatimFetch(url) as NominatimResult | null;
      if (!data?.address) return '';
      const parts = [
        data.address.municipality || data.address.city || data.address.town || data.address.village,
        data.address.state,
      ].filter(Boolean);
      return parts.join(', ');
    } catch {
      return '';
    }
  }, []);

  const forwardGeocode = useCallback((query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query || query.trim().length < 3) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&countrycodes=mx&accept-language=es&limit=5`;
        const data = (await nominatimFetch(url)) as NominatimResult[] | null;
        if (!data) {
          setSuggestions([]);
          return;
        }
        setSuggestions(
          data.map((r) => ({
            label: r.display_name,
            lat: parseFloat(r.lat),
            lng: parseFloat(r.lon),
          }))
        );
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, DEBOUNCE_MS);
  }, []);

  const clearSuggestions = useCallback(() => setSuggestions([]), []);

  return { suggestions, isSearching, reverseGeocode, forwardGeocode, clearSuggestions };
}
