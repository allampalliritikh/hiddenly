import { FiStar } from "react-icons/fi";

const MustTryCard = ({ mustTry = [] }) => {
  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10">
          <FiStar
            size={24}
            className="text-amber-400"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Must Try
          </h2>

          <p className="text-sm text-slate-400">
            Popular recommendations from people who visited this place.
          </p>
        </div>
      </div>

      {mustTry.length > 0 ? (
        <div className="flex flex-wrap gap-4">
          {mustTry.map((item, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-500/20"
            >
              <span className="text-lg">🍽️</span>

              <span className="font-medium text-white">
                {item}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-800/40 p-8 text-center">
          <div className="mb-3 text-5xl">🍽️</div>

          <h3 className="text-lg font-semibold text-white">
            No recommendations yet
          </h3>

          <p className="mt-2 text-slate-400">
            Be the first to recommend something visitors shouldn't miss.
          </p>
        </div>
      )}
    </section>
  );
};

export default MustTryCard;