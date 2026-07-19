import {
  FiMapPin,
  FiHeart,
  FiBookmark,
  FiShare2,
  FiEye,
  FiCamera,
  FiClock,
} from "react-icons/fi";

const PlaceHeader = ({ place }) => {
  return (
    <div className="mb-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

        {/* Left Section */}
        <div>

          <div className="mb-4 flex flex-wrap gap-3">
            <span className="rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-400">
              {place.category}
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white">
              ₹ {place.budget}
            </span>
          </div>

          <h1 className="text-5xl font-bold text-white">
            {place.name}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-6 text-slate-300">

            <div className="flex items-center gap-2">
              <FiMapPin />
              <span>
                {place.city}, {place.state}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FiClock />
              <span>{place.bestTime}</span>
            </div>

            <div className="flex items-center gap-2">
              ⭐
              <span>{place.averageRating || 0} ({place.totalReviews || 0} Reviews)</span>
            </div>

            <div className="flex items-center gap-2">
              <FiHeart />
              <span>{place.likes || 0} Likes</span>
            </div>

            <div className="flex items-center gap-2">
              <FiBookmark />
              <span>{place.saves || 0} Saves</span>
            </div>

            <div className="flex items-center gap-2">
              <FiEye />
              <span>{place.views || 0} Views</span>
            </div>

          </div>

        </div>

        {/* Right Buttons */}
        <div className="flex gap-4">

          <button
            className={`rounded-2xl border border-white/10 p-4 transition ${
              place.isLiked
                ? "bg-rose-500 text-white"
                : "bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            <FiHeart size={22} />
          </button>

          <button
            className={`rounded-2xl border border-white/10 p-4 transition ${
              place.isSaved
                ? "bg-cyan-500 text-slate-950"
                : "bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            <FiBookmark size={22} />
          </button>

          <button className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white transition hover:bg-white/10">
            <FiShare2 size={22} />
          </button>

        </div>

      </div>
    </div>
  );
};

export default PlaceHeader;