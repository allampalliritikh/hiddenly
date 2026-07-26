import { FiSearch, FiMapPin } from "react-icons/fi";
import { useSearch } from "../../context/SearchContext";

const SearchSection = () => {
  const { searchQuery, setSearchQuery } = useSearch();

  return (
    <section className="px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200/50">
          <div className="flex flex-col gap-4 md:flex-row">
            {/* Search */}
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
              <FiSearch className="text-xl text-blue-600" />

              <input
                type="text"
                placeholder="Search hidden cafés, viewpoints, street food..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 md:w-64">
              <FiMapPin className="text-xl text-blue-600" />

              <input
                type="text"
                placeholder="Location"
                className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <button
              className="
                rounded-2xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:bg-blue-700
                hover:shadow-md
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