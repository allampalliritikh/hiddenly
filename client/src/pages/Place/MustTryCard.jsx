const MustTryCard = ({ mustTry = [] }) => {
  return (
    <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-5 text-2xl font-semibold text-white">
        Must Try
      </h2>

      <div className="flex flex-wrap gap-3">
        {mustTry.length > 0 ? (
          mustTry.map((item, index) => (
            <span
              key={index}
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950"
            >
              {item}
            </span>
          ))
        ) : (
          <p className="text-slate-400">
            No recommendations available.
          </p>
        )}
      </div>
    </div>
  );
};

export default MustTryCard;