import { FiStar } from "react-icons/fi";

const MustTryCard = ({ mustTry = [] }) => {
  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10">
          <FiStar
            size={24}
            className="text-amber-400"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Must Try
          </h2>

          <p className="text-sm text-slate-500">
            Popular recommendations from people who visited this place.
          </p>
        </div>
      </div>

      {mustTry.length > 0 ? (
        <div className="flex flex-wrap gap-4">
          {mustTry.map((item, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-amber-100"
            >
              <span className="text-lg">🍽️</span>

              <span className="font-medium text-slate-900">
                {item}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <div className="mb-3 text-5xl">🍽️</div>

          <h3 className="text-lg font-semibold text-slate-900">
            No recommendations yet
          </h3>

          <p className="mt-2 text-slate-500">
            Be the first to recommend something visitors shouldn't miss.
          </p>
        </div>
      )}
    </section>
  );
};

export default MustTryCard;