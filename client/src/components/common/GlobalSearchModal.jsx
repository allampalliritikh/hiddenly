import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiX,
  FiUser,
  FiMapPin,
  FiMessageSquare,
  FiArrowRight,
} from "react-icons/fi";

import { searchService } from "../../services/search.service";

const GlobalSearchModal = ({ onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState({
    users: [],
    places: [],
    experiences: [],
  });
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () =>
      document.removeEventListener(
        "keydown",
        handleEscape
      );
  }, [onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults({ users: [], places: [], experiences: [] });
      setSearched(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await searchService.globalSearch(
          query
        );

        setResults(response.data);
        setSearched(true);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  const goToFullResults = (type) => {
    onClose();
    navigate(
      `/search?q=${encodeURIComponent(query)}&type=${type}`
    );
  };

  const goTo = (path) => {
    onClose();
    navigate(path);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    goToFullResults("places");
  };

  const hasResults =
    results.users.length > 0 ||
    results.places.length > 0 ||
    results.experiences.length > 0;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 px-6 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[70vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-slate-100 px-5 py-4"
        >
          <FiSearch className="shrink-0 text-blue-600" size={20} />

          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places, people, experiences..."
            className="w-full bg-transparent text-lg text-slate-900 outline-none placeholder:text-slate-400"
          />

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <FiX size={18} />
          </button>
        </form>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-3">
          {!query.trim() && (
            <div className="py-16 text-center text-slate-400">
              Start typing to search Hiddenly.
            </div>
          )}

          {query.trim() && loading && !searched && (
            <div className="space-y-2 p-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 animate-pulse rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          )}

          {query.trim() && searched && !hasResults && (
            <div className="py-16 text-center text-slate-500">
              No results for "{query}"
            </div>
          )}

          {results.places.length > 0 && (
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between px-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Places
                </p>

                <button
                  onClick={() => goToFullResults("places")}
                  className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  See all <FiArrowRight size={12} />
                </button>
              </div>

              {results.places.map((place) => (
                <button
                  key={place._id}
                  onClick={() =>
                    goTo(`/place/${place._id}`)
                  }
                  className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-slate-50"
                >
                  {place.images?.[0]?.url ? (
                    <img
                      src={place.images[0].url}
                      alt={place.name}
                      className="h-11 w-11 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                      <FiMapPin className="text-blue-600" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {place.name}
                    </p>

                    <p className="truncate text-sm text-slate-500">
                      {place.city}, {place.state}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.users.length > 0 && (
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between px-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  People
                </p>

                <button
                  onClick={() => goToFullResults("users")}
                  className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  See all <FiArrowRight size={12} />
                </button>
              </div>

              {results.users.map((u) => (
                <button
                  key={u._id}
                  onClick={() =>
                    goTo(`/profile/${u.username}`)
                  }
                  className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-slate-50"
                >
                  {u.avatar ? (
                    <img
                      src={u.avatar}
                      alt={u.fullName}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50">
                      <FiUser className="text-blue-600" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {u.fullName}
                    </p>

                    <p className="truncate text-sm text-slate-500">
                      @{u.username}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.experiences.length > 0 && (
            <div className="mb-2">
              <div className="mb-2 flex items-center justify-between px-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Experiences
                </p>

                <button
                  onClick={() =>
                    goToFullResults("experiences")
                  }
                  className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  See all <FiArrowRight size={12} />
                </button>
              </div>

              {results.experiences.map((exp) => (
                <button
                  key={exp._id}
                  onClick={() =>
                    goTo(`/place/${exp.place?._id}`)
                  }
                  className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-slate-50"
                >
                  {exp.user?.avatar ? (
                    <img
                      src={exp.user.avatar}
                      alt={exp.user.fullName}
                      className="h-11 w-11 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                      <FiMessageSquare className="text-amber-600" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {exp.title}
                    </p>

                    <p className="truncate text-sm text-slate-500">
                      by @
                      {exp.user?.username || "someone"} ·{" "}
                      {exp.place?.name || "a place"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalSearchModal;