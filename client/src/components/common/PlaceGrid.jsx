import PlaceCard from "../cards/PlaceCard";
import PlaceSkeleton from "../cards/PlaceSkeleton";

const PlaceGrid = ({
  places = [],
  loading = false,
  error = "",
}) => {
  if (loading) {
    return (
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <PlaceSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-10 text-center">
        <h3 className="text-xl font-semibold text-red-400">
          Failed to load places
        </h3>

        <p className="mt-2 text-slate-400">
          Please try again in a few moments.
        </p>
      </div>
    );
  }

  if (!places.length) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
        <h3 className="text-2xl font-semibold text-white">
          No places found
        </h3>

        <p className="mt-3 text-slate-400">
          Try searching for another category or location.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
      {places.map((place) => (
        <PlaceCard
          key={place._id}
          place={place}
        />
      ))}
    </div>
  );
};

export default PlaceGrid;