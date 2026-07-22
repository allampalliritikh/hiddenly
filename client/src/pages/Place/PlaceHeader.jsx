import {
  FiMapPin,
  FiHeart,
  FiBookmark,
  FiEye,
  FiClock,
  FiStar,
  FiTag,
  FiCamera,
} from "react-icons/fi";

const StatCard = ({
  icon,
  title,
  value,
  subtitle,
  color = "text-cyan-400",
}) => (
  <div className="min-h-[120px] rounded-2xl border border-white/10 bg-slate-800/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:bg-slate-800">
    <div className={`mb-3 flex items-center gap-2 ${color}`}>
      {icon}
      <span className="text-sm font-medium">
        {title}
      </span>
    </div>

    <p className="truncate text-2xl font-bold text-white">
      {value}
    </p>

    {subtitle && (
      <p className="mt-1 truncate text-xs text-slate-400">
        {subtitle}
      </p>
    )}
  </div>
);

const PlaceHeader = ({ place }) => {
  return (
    <section className="mb-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">

      {/* Top */}

      <div className="flex flex-wrap items-center gap-3">

        <span className="flex items-center gap-2 rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-400">
          <FiTag />
          {place.category || "Other"}
        </span>

        {place.budget && (
          <span className="rounded-full bg-green-500/15 px-4 py-2 text-sm font-semibold text-green-400">
            ₹ {place.budget}
          </span>
        )}

      </div>

      {/* Title */}

      <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
        {place.name}
      </h1>

      {/* Location */}

      <div className="mt-5 flex flex-wrap items-center gap-3 text-slate-400">

        <div className="flex items-center gap-2">

          <FiMapPin className="text-cyan-400" />

          <span className="text-lg">
            {place.city}
            {place.state ? `, ${place.state}` : ""}
            {place.country ? `, ${place.country}` : ""}
          </span>

        </div>

      </div>

      {/* Stats */}

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">

        <StatCard
          icon={<FiStar />}
          title="Rating"
          value={place.averageRating ?? 0}
          subtitle={`${place.totalReviews ?? 0} Reviews`}
          color="text-yellow-400"
        />

        <StatCard
          icon={<FiClock />}
          title="Best Time"
          value={place.bestTime || "Anytime"}
          color="text-blue-400"
        />

        <StatCard
          icon={<FiHeart />}
          title="Likes"
          value={place.likes || 0}
          color="text-rose-400"
        />

        <StatCard
          icon={<FiBookmark />}
          title="Saves"
          value={place.saves || 0}
          color="text-cyan-400"
        />

        <StatCard
          icon={<FiEye />}
          title="Views"
          value={place.views || 0}
          color="text-violet-400"
        />

        <StatCard
          icon={<FiCamera />}
          title="Photos"
          value={place.images?.length || 0}
          color="text-green-400"
        />

      </div>

    </section>
  );
};

export default PlaceHeader;