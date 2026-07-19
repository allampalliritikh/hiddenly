import HiddenlyMap from "../components/map/HiddenlyMap";

const ExploreMap = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Explore Map
        </h1>

        <p className="mt-2 text-slate-400">
          Discover hidden places around you.
        </p>
      </div>

      <HiddenlyMap />
    </div>
  );
};

export default ExploreMap;