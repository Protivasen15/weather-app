import axiosInstance from "../axiosinstance";
import WEATHER_ENDPOINTS from "../endpoint";

export const getCurrentWeather = (city: string) => {
  return axiosInstance.get(WEATHER_ENDPOINTS.CURRENT_WEATHER, {
    params: {
      q: city,
      units: "metric", // 
    },
  });
};
