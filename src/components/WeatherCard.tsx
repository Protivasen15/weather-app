interface Props {
  temperature: number; // Celsius
  description: string;
  city: string;
  unit: "metric" | "imperial";
}

const WeatherCard = ({
  temperature,
  description,
  city,
  unit,
}: Props) => {
  const displayTemp =
    unit === "metric"
      ? temperature
      : (temperature * 9) / 5 + 32;

  return (
    <div className="w-full max-w-md mx-auto mt-10 p-6 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/20 shadow-xl text-white">
      <h2 className="text-2xl font-semibold text-center">
        {city}
      </h2>

      <div className="flex justify-center items-center mt-6">
        <span className="text-6xl font-bold">
          {displayTemp.toFixed(1)}
        </span>
        <span className="text-2xl ml-2">
          {unit === "metric" ? "°C" : "°F"}
        </span>
      </div>

      <p className="text-center mt-3 text-white/80 capitalize">
        {description}
      </p>
    </div>
  );
};

export default WeatherCard;
