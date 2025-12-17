import { useState } from "react";
import { getCurrentWeather } from "../API/functions/weather.function";
import { WeatherData } from "../types/weather";

export const useWeather = () => {
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWeather = async (
        city: string,
        unit: "metric" | "imperial"
    ) => {
        try {
            setLoading(true);
            setError("");
            const res = await getCurrentWeather(city, unit);
            setData(res.data);
        } catch {
            setError("City not found");
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, fetchWeather };
};
