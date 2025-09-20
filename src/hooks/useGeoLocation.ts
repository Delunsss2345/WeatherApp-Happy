import { useEffect, useState } from "react";

interface GeoLocationCoordinates {
  lat: number | null;
  long: number | null;
}

interface UserLocationReturn {
  lat: number | null;
  lon: number | null;
  error: string | null;
}

const useGeoLocation = (): UserLocationReturn => {
  const [location, setLocation] = useState<GeoLocationCoordinates>({
    lat: null,
    long: null,
  });
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    //Get định vị location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        //Cho phép lấy location thì gắn vị trí
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            long: position.coords.longitude,
          });
          setError(null);
        },
        //Trình duyệt từ chối set Lỗi
        (err) => {
          setError(err.message);
        }
      );
    } else {
      setError("Geolocation không hỗ trợ với trình duyệt hiện tại");
    }
  }, []);
  return { lat: location.lat, lon: location.long, error };
};

export default useGeoLocation;
