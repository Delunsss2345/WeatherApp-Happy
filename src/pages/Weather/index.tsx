import useGeoLocation from "@/hooks/useGeoLocation";
import WeatherLayout from "@/layouts/WeatherLayout";
import { GetWeather } from "@/services/api";
import { useEffect, useState } from "react";

interface WeatherData {
  location: {
    name: string;
    country: string;
    localTime: string;
  };
  current: {
    temp_c: number;
    condition: {
      text: string;
    };
    wind_mph: number;
    humidity: number;
    feelslike_c: number;
  };
  forecast: {
    forecastday: Array<{
      hour: Array<{
        time: string;
        temp_c: number;
        condition: {
          text: string;
        };
      }>;
      day: {
        maxtemp_c: number;
        mintemp_c: number;
        condition: {
          text: string;
        };
      };
    }>;
  };
}

const Weather = () => {
  const { lat, lon, error } = useGeoLocation();
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (lat && lon) {
      GetWeather(lat.toString(), lon.toString())
        .then((res) => {
          setData(res?.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching weather:", err);
          setLoading(false);
        });
    } else if (error) {
      console.log("Error getting location:", error);
      setLoading(false);
    }
  }, [lat, lon, error]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-black">Loading weather data...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-white">Unable to load weather data</div>
      </div>
    );
  }

  const getNextFourHours = () => {
    const currentTime = data.location.localTime?.split(" ")[1];
    const currentHour = currentTime ? parseInt(currentTime.split(":")[0]) : 12;

    const firstDay =
      data.forecast?.forecastday[0]?.hour?.filter((hoursData) => {
        const hour = parseInt(hoursData.time.split(" ")[1].split(":")[0]);
        return hour > currentHour;
      }) || [];

    if (firstDay.length < 6) {
      const remainingHours = 6 - firstDay.length;
      const secondDay =
        data.forecast?.forecastday[1]?.hour?.slice(0, remainingHours) || [];
      return [...firstDay, ...secondDay];
    }

    return firstDay.slice(0, 6);
  };

  const location = `${data.location.name}, ${data.location.country}`;
  const currentTime = data.location.localTime?.split(" ")[1];
  const currentHour = currentTime ? currentTime.split(":")[0] : "12";

  const hourlyData = getNextFourHours().map((hour) => ({
    time: hour.time.split(" ")[1],
    temp: Math.round(hour.temp_c),
    note: hour.condition.text,
  }));

  const dailyData = data.forecast.forecastday.slice(0, 6).map((day, index) => ({
    day:
      index === 0
        ? "Today"
        : new Date(day.hour[0].time).toLocaleDateString("en", {
            weekday: "short",
          }),
    temp: Math.round(day.day.maxtemp_c),
    note: day.day.condition.text,
  }));

  return (
    <>
      <WeatherLayout
        location={location}
        headerProps={{
          showTime: true,
          showDate: true,
        }}
        contentProps={{
          temp: Math.round(data.current.temp_c),
          feelsLike: Math.round(data.current.feelslike_c),
          summary: data.current.condition.text,
          wind: `${data.current.wind_mph} mph`,
          humidity: `${data.current.humidity}%`,
          daily: dailyData,
        }}
        sideBarProps={{
          temp: Math.round(data.current.temp_c),
          summary: data.current.condition.text,
          wind: `${data.current.wind_mph} mph`,
          humidity: `${data.current.humidity}%`,
          hourly: hourlyData,
        }}
      ></WeatherLayout>
    </>
  );
};

export default Weather;
