import { FiSearch, FiMapPin } from "react-icons/fi";
import { useSearch } from "../../context/SearchContext";

const SearchSection = () => {
  const { searchQuery, setSearchQuery } = useSearch();

  return (
    <section className="px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-4 md:flex-row">
            {/* Search */}
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4">
              <FiSearch className="text-xl text-cyan-400" />

              <input
                type="text"
                placeholder="Search hidden cafés, viewpoints, street food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-5 py-4 md:w-64">
              <FiMapPin className="text-xl text-cyan-400" />

              <input
                type="text"
                placeholder="Location"
                className="w-full bg-transparent text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <button
              className="
                rounded-2xl
                bg-cyan-500
                px-8
                py-4
                font-semibold
                text-slate-950
                transition-all
                duration-300
                hover:bg-cyan-400
                hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
                active:scale-95
              "
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;