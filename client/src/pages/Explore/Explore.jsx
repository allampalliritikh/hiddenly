import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import PageHeader from "../../components/ui/PageHeader";
import PlaceGrid from "../../components/common/PlaceGrid";
import { placeService } from "../../services/place.service";
import ExploreFilters from "./ExploreFilters";

const DEFAULT_FILTERS = {
  q: "",
  category: "",
  city: "",
  budget: "",
  minRating: "",
  sort: "newest",
};

const LIMIT = 12;

const Explore = () => {
  const [filters, setFilters] = useState(
    DEFAULT_FILTERS
  );

  const [places, setPlaces] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] =
    useState(false);
  const [error, setError] = useState("");

  const sentinelRef = useRef(null);
  const requestIdRef = useRef(0);

  const buildParams = useCallback(
    (pageNum) => {
      const params = { page: pageNum, limit: LIMIT };

      if (filters.q) params.q = filters.q;
      if (filters.category)
        params.category = filters.category;
      if (filters.city) params.city = filters.city;
      if (filters.budget)
        params.budget = filters.budget;
      if (filters.minRating)
        params.minRating = filters.minRating;
      if (filters.sort) params.sort = filters.sort;

      return params;
    },
    [filters]
  );

  const fetchPlaces = useCallback(
    async (pageNum, replace) => {
      const requestId = ++requestIdRef.current;

      try {
        if (replace) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        setError("");

        const response =
          await placeService.explorePlaces(
            buildParams(pageNum)
          );

        // Ignore stale responses from a previous,
        // superseded filter change.
        if (requestId !== requestIdRef.current) return;

        setPlaces((prev) =>
          replace
            ? response.data
            : [...prev, ...response.data]
        );

        setPage(response.page);
        setTotalPages(response.totalPages);
        setTotal(response.total);
        setHasMore(response.hasMore);
      } catch (err) {
        if (requestId !== requestIdRef.current) return;

        console.error(err);
        setError("Failed to load places.");
      } finally {
        if (requestId !== requestIdRef.current) return;

        setLoading(false);
        setLoadingMore(false);
      }
    },
    [buildParams]
  );

  // Refetch (from page 1) whenever filters change,
  // debounced so typing doesn't fire a request per key.
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPlaces(1, true);
    }, 400);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.q,
    filters.category,
    filters.city,
    filters.budget,
    filters.minRating,
    filters.sort,
  ]);

  // Infinite scroll via IntersectionObserver
  useEffect(() => {
    const node = sentinelRef.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore &&
          !loading &&
          !loadingMore
        ) {
          fetchPlaces(page + 1, false);
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasMore, loading, loadingMore, page, fetchPlaces]);

  const activeCount = [
    filters.q,
    filters.category,
    filters.city,
    filters.budget,
    filters.minRating,
  ].filter(Boolean).length;

  return (
    <>
      <PageHeader
        title="Explore Hidden Places"
        subtitle="Discover authentic cafés, viewpoints, street food, weekend trips, and hidden gems recommended by locals."
      />

      <section className="px-6 pb-6 pt-10">
        <div className="mx-auto max-w-5xl">
          <ExploreFilters
            filters={filters}
            onChange={setFilters}
            onClear={() =>
              setFilters(DEFAULT_FILTERS)
            }
            activeCount={activeCount}
          />
        </div>
      </section>

      <section className="px-6 pb-24 pt-10">
        <div className="mx-auto max-w-7xl">
          {!loading && !error && (
            <p className="mb-6 text-sm text-slate-500">
              {total} place{total !== 1 ? "s" : ""}{" "}
              found
            </p>
          )}

          <PlaceGrid
            places={places}
            loading={loading}
            error={error}
          />

          {/* Infinite scroll sentinel */}
          {!loading && !error && hasMore && (
            <div
              ref={sentinelRef}
              className="mt-4 h-4 w-full"
            />
          )}

          {loadingMore && (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map(
                (_, i) => (
                  <div
                    key={i}
                    className="h-[380px] animate-pulse rounded-3xl bg-slate-100"
                  />
                )
              )}
            </div>
          )}

          {!loading &&
            !loadingMore &&
            !error &&
            places.length > 0 &&
            !hasMore && (
              <p className="mt-10 text-center text-sm text-slate-500">
                You've reached the end — {total}{" "}
                place{total !== 1 ? "s" : ""} total.
              </p>
            )}

          {!loading &&
            !error &&
            places.length > 0 &&
            hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() =>
                    fetchPlaces(page + 1, false)
                  }
                  disabled={loadingMore}
                  className="rounded-2xl border border-slate-200 bg-white px-8 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50"
                >
                  {loadingMore
                    ? "Loading..."
                    : `Load More (Page ${page} of ${totalPages})`}
                </button>
              </div>
            )}
        </div>
      </section>
    </>
  );
};

export default Explore;