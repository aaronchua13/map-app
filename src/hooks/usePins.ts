import { useState, useCallback, useEffect } from 'react';
import type { Pin } from '../types';
import { reverseGeocode } from '../utils/geocoding';

const STORAGE_KEY = 'map_app_pins';

export function usePins() {
  const [pins, setPins] = useState<Pin[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pins));
  }, [pins]);

  const addPinAtLocation = useCallback(async (lat: number, lon: number) => {
    setIsGeocoding(true);
    try {
      const address = await reverseGeocode(lat, lon);
      const newPin: Pin = {
        id: Math.random().toString(36).substring(2, 11),
        name: 'Pinned location',
        description: address,
        position: [lat, lon],
      };
      setPins((current) => [...current, newPin]);
      setActivePinId(newPin.id);
      return newPin;
    } finally {
      setIsGeocoding(false);
    }
  }, []);

  const deletePin = useCallback((pinId: string) => {
    setPins((current) => current.filter((p) => p.id !== pinId));
    setActivePinId((current) => (current === pinId ? null : current));
  }, []);

  const updatePin = useCallback((updatedPin: Pin) => {
    setPins((current) =>
      current.map((p) => (p.id === updatedPin.id ? updatedPin : p))
    );
  }, []);

  const selectPin = useCallback((pinId: string | null) => {
    setActivePinId(pinId);
  }, []);

  return {
    pins,
    activePinId,
    isGeocoding,
    addPinAtLocation,
    deletePin,
    updatePin,
    selectPin,
    setIsGeocoding,
  };
}
