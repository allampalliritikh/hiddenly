import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FiUser,
  FiMapPin,
  FiMessageSquare,
  FiSearch,
} from "react-icons/fi";

import { searchService } from "../../services/search.service";
import PageHeader from "../../components/ui/PageHeader";

const TABS = [
  { id: "places", label: "Places", icon: FiMapPin },
  { id: "users", label: "People", icon: FiUser },
  {
    id: "experiences",
    label: "Experiences",
    icon: FiMessageSquare,
  },
];

const SearchResults = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const type = searchParams.get("type") || "places";

  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchResults = useCallback(
    async (pageNum) => {
      if (!q.trim()) {
        setResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const response = await searchService.searchByType(
          q,
          type,
          pageNum
        );

        setResults(response.data);
        setPage(response.page);
        setTotalPages(response.totalPages);
        setTotal(response.total);
      } catch (error) {
        console.error(error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [q, type]
  );

  useEffect(() => {
    fetchResults(1);
  }, [fetchResults]);

  const switchTab = (newType) => {
    setSearchParams({ q, type: newType });
  };

  return (
    <>
      <PageHeader
        title={q ? `Results for "${q}"` : "Search"}
        subtitle={
          !loading && q
            ? `${total} ${type} found`
            : "Search Hiddenly for places, people, and experiences."
        }
      />

      <section className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          {/* Tabs */}
          <div className="mb-8 flex gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = type === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => switchTab(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {!q.trim() ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
              <FiSearch
                size={32}
                className="mx-auto mb-4 text-slate-300"
              />

              <p className="text-slate-500">
                Use the search bar in the navigation to
                get started.
              </p>
            </div>
          ) : loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-16 text-center shadow-sm">
              <p className="text-lg font-semibold text-slate-900">
                No {type} found for "{q}"
              </p>

              <p className="mt-2 text-slate-500">
                Try a different search term or category.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {type === "places" &&
                  results.map((place) => (
                    <button
                      key={place._id}
                      onClick={() =>
                        navigate(`/place/${place._id}`)
                      }
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                    >
                      {place.images?.[0]?.url ? (
                        <img
                          src={place.images[0].url}
                          alt={place.name}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                          <FiMapPin className="text-blue-600" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {place.name}
                        </p>

                        <p className="truncate text-sm text-slate-500">
                          {place.city}, {place.state}
                        </p>

                        <span className="mt-1 inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
                          {place.category}
                        </span>
                      </div>
                    </button>
                  ))}

                {type === "users" &&
                  results.map((u) => (
                    <button
                      key={u._id}
                      onClick={() =>
                        navigate(`/profile/${u.username}`)
                      }
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                    >
                      {u.avatar ? (
                        <img
                          src={u.avatar}
                          alt={u.fullName}
                          className="h-16 w-16 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-50">
                          <FiUser className="text-blue-600" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {u.fullName}
                        </p>

                        <p className="truncate text-sm text-slate-500">
                          @{u.username}
                        </p>

                        {u.bio && (
                          <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                            {u.bio}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}

                {type === "experiences" &&
                  results.map((exp) => (
                    <button
                      key={exp._id}
                      onClick={() =>
                        navigate(
                          `/place/${exp.place?._id}`
                        )
                      }
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                    >
                      {exp.user?.avatar ? (
                        <img
                          src={exp.user.avatar}
                          alt={exp.user.fullName}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                          <FiMessageSquare className="text-amber-600" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          {exp.title}
                        </p>

                        <p className="truncate text-sm text-slate-500">
                          by @
                          {exp.user?.username ||
                            "someone"}{" "}
                          · {exp.place?.name || "a place"}
                        </p>

                        <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                          {exp.story}
                        </p>
                      </div>
                    </button>
                  ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    onClick={() =>
                      fetchResults(page - 1)
                    }
                    disabled={page <= 1}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-sm text-slate-500">
                    Page {page} of {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      fetchResults(page + 1)
                    }
                    disabled={page >= totalPages}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default SearchResults;