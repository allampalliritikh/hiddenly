import { FiSearch, FiMapPin, FiX } from "react-icons/fi";

export const EXPLORE_CATEGORIES = [
  "Cafe",
  "Restaurant",
  "Street Food",
  "Date Spot",
  "Photography Spot",
  "Sunrise Point",
  "Sunset Point",
  "Park",
  "Beach",
  "Market",
  "Event",
  "Other",
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Liked" },
  { value: "name_asc", label: "Name (A-Z)" },
];

const RATING_OPTIONS = [
  { value: "", label: "Any Rating" },
  { value: "4", label: "4+ Stars" },
  { value: "3", label: "3+ Stars" },
  { value: "2", label: "2+ Stars" },
  { value: "1", label: "1+ Stars" },
];

const ExploreFilters = ({
  filters,
  onChange,
  onClear,
  activeCount,
}) => {
  const handleField = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const selectClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/50">
      {/* Search + City */}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" />

          <input
            type="text"
            placeholder="Search hidden cafés, viewpoints, street food..."
            value={filters.q}
            onChange={(e) =>
              handleField("q", e.target.value)
            }
            className={inputClass}
          />
        </div>

        <div className="relative">
          <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" />

          <input
            type="text"
            placeholder="City"
            value={filters.city}
            onChange={(e) =>
              handleField("city", e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      {/* Category Chips */}

      <div className="mt-4 flex gap-3 overflow-x-auto pb-1 scrollbar-none">
        {EXPLORE_CATEGORIES.map((cat) => {
          const isActive = filters.category === cat;

          return (
            <button
              key={cat}
              onClick={() =>
                handleField(
                  "category",
                  isActive ? "" : cat
                )
              }
              className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 active:scale-95 ${
                isActive
                  ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Budget, Rating, Sort */}

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
          <span className="pl-4 pr-1 font-semibold text-slate-400 select-none">
            ₹
          </span>

          <input
            type="text"
            placeholder="500"
            value={filters.budget.replace(/^₹/, "")}
            onChange={(e) =>
              handleField(
                "budget",
                e.target.value
                  ? `₹${e.target.value}`
                  : ""
              )
            }
            className="w-full bg-transparent py-3 pr-4 text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>

        <select
          value={filters.minRating}
          onChange={(e) =>
            handleField("minRating", e.target.value)
          }
          className={selectClass}
        >
          {RATING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <select
          value={filters.sort}
          onChange={(e) =>
            handleField("sort", e.target.value)
          }
          className={selectClass}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>

      {activeCount > 0 && (
        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
          <p className="text-sm text-slate-500">
            {activeCount} filter
            {activeCount > 1 ? "s" : ""} applied
          </p>

          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            <FiX size={16} />
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default ExploreFilters;