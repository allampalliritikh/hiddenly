import { useEffect, useState } from "react";
import { FiCompass } from "react-icons/fi";

import { placeService } from "../../services/place.service";
import PlaceGrid from "../../components/common/PlaceGrid";

const SimilarPlaces = ({ placeId }) => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchSimilar = async () => {
      try {
        setLoading(true);

        const response =
          await placeService.getSimilarPlaces(
            placeId
          );

        if (active) setPlaces(response.data);
      } catch (error) {
        console.error(error);
        if (active) setPlaces([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSimilar();

    return () => {
      active = false;
    };
  }, [placeId]);

  // Don't render the section at all once we know
  // there's genuinely nothing to show.
  if (!loading && places.length === 0) return null;

  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
          <FiCompass
            size={24}
            className="text-blue-600"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Similar Places
          </h2>

          <p className="text-sm text-slate-500">
            More hidden gems you might like.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-[340px] animate-pulse rounded-3xl bg-slate-100"
            />
          ))}
        </div>
      ) : (
        <PlaceGrid places={places} />
      )}
    </section>
  );
};

export default SimilarPlaces;