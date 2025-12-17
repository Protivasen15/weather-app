import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBox";
import WeatherCard from "../components/WeatherCard";
import UnitToggle from "../components/UnitToggle";
import { getCurrentWeather } from "../API/functions/weather.function";

const STORAGE_KEY = "weather_cache_v1";

const Home = () => {
    const [city, setCity] = useState("");
    const [unit, setUnit] = useState<"metric" | "imperial">("metric");
    const [weather, setWeather] = useState<any>(null);
    const [error, setError] = useState("");

    // ✅ LOAD FROM LOCALSTORAGE ON FIRST LOAD
    useEffect(() => {
        const cached = localStorage.getItem(STORAGE_KEY);

        if (cached) {
            const parsed = JSON.parse(cached);
            setCity(parsed.city);
            setWeather(parsed.weather);
        } else {
            // fallback → Kolkata
            loadWeather("Kolkata");
        }
    }, []);

    // 🔥 COMMON FUNCTION (API + CACHE)
    const loadWeather = async (cityName: string) => {
        try {
            setError("");
            const res = await getCurrentWeather(cityName);

            setCity(cityName);
            setWeather(res.data);

            // ✅ SAVE TO LOCALSTORAGE
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    city: cityName,
                    weather: res.data,
                    timestamp: Date.now(),
                })
            );
        } catch (err: any) {
            console.error(err?.response?.data);
            setWeather(null);
            setError(
                err?.response?.data?.message || "Something went wrong ❌"
            );
        }
    };

    const handleSearch = () => {
        if (!city.trim()) return;
        loadWeather(city);
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4 py-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between max-w-5xl mx-auto mb-8 gap-4">
                <h1 className="text-white text-3xl md:text-4xl font-bold">
                    Weather App 🌍
                </h1>

                <UnitToggle unit={unit} setUnit={setUnit} />
            </div>

            {/* Search */}
            <SearchBar
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onSearch={handleSearch}
            />

            {/* Error */}
            {error && (
                <p className="text-center text-red-200 mt-4">
                    {error}
                </p>
            )}

            {/* Weather Card */}
            {weather && (
                <WeatherCard
                    temperature={weather.main.temp} // Celsius
                    description={weather.weather[0].description}
                    city={`${weather.name}, ${weather.sys.country}`}
                    unit={unit}
                />
            )}
        </div>
    );
};

export default Home;
