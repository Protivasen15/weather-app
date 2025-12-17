const SearchBar = ({ value, onChange, onSearch }) => {
    return (
        <div className="flex w-full max-w-xl mx-auto gap-3">
            <input
                type="text"
                placeholder="Search city..."
                value={value}
                onChange={onChange}
                className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/70 outline-none backdrop-blur-md border border-white/20 focus:ring-2 focus:ring-white/40"
            />

            <button
                onClick={onSearch}
                className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-100 transition"
            >
                Search
            </button>
        </div>
    );
};

export default SearchBar;
