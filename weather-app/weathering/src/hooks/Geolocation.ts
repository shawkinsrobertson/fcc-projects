import { useEffect, useState } from 'react';

export default function useGeolocation() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<GeolocationCoordinates | null>(null);
  const [error, setError] = useState<GeolocationPositionError | null>(null);

  useEffect(() => {
    const onSuccess = (position: GeolocationPosition) => {
      setLoading(false);
      setError(null);
      setData(position.coords);
    };

    const onError = (positionError: GeolocationPositionError) => {
      setLoading(false);
      setError(positionError);
    };

    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  }, []);

  return { loading, data, error };
}