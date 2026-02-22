import { useState } from "react";

function useGeolocation(defaultLocation = null) {
  const [position, setPosition] = useState(defaultLocation);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  function getPosition() {
    setIsLoading(true);
    if (!navigator.geolocation)
      setError("Geoloaction is not supported by your device");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setIsLoading(false);
      },
      (err) => {
        setError(err);
        setIsLoading(false);
      },
      null
    );
  }

  return [isLoading, error, position, getPosition];
}

export { useGeolocation };
