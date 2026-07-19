const PlaceSkeleton = () => {
  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        animate-pulse
      "
    >
      {/* Image */}
      <div className="h-64 bg-slate-800" />

      {/* Content */}
      <div className="space-y-4 p-5">
        <div className="h-6 w-3/4 rounded bg-slate-800" />

        <div className="h-4 w-1/2 rounded bg-slate-800" />

        <div className="space-y-2">
          <div className="h-3 rounded bg-slate-800" />
          <div className="h-3 w-5/6 rounded bg-slate-800" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="h-10 rounded-xl bg-slate-800" />
          <div className="h-10 rounded-xl bg-slate-800" />
          <div className="h-10 rounded-xl bg-slate-800" />
          <div className="h-10 rounded-xl bg-slate-800" />
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-24 rounded bg-slate-800" />
          <div className="h-10 w-28 rounded-xl bg-slate-800" />
        </div>
      </div>
    </div>
  );
};

export default PlaceSkeleton;