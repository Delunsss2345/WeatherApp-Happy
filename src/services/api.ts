import axios from "axios";

export const GetWeather = async (lat: string, lon: string) =>
  await axios.get(
    `https://api.weatherapi.com/v1/forecast.json?key=${
      import.meta.env.VITE_KEY_OPEN_WEATHER
    }&q=${lat},${lon}&days=2`
  );
