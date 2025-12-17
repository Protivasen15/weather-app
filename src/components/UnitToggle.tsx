const UnitToggle = ({ unit, setUnit }) => {
    return (
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md p-1 rounded-full border border-white/30">
            <button
                onClick={() => setUnit("metric")}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition
          ${unit === "metric"
                        ? "bg-white text-indigo-700"
                        : "text-white hover:bg-white/20"
                    }`}
            >
                °C
            </button>

            <button
                onClick={() => setUnit("imperial")}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition
          ${unit === "imperial"
                        ? "bg-white text-indigo-700"
                        : "text-white hover:bg-white/20"
                    }`}
            >
                °F
            </button>
        </div>
    );
};

export default UnitToggle;
