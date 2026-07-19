import {
  FiHeart,
  FiMapPin,
  FiCheckCircle,
  FiCamera,
  FiWifi,
  FiTruck,
  FiClock,
  FiEye,
  FiUser,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import Button from "../ui/Button";
import Badge from "../ui/Badge";
import UserHoverCard from "../../components/common/UserHoverCard";

const PlaceCard = ({ place }) => {
  const navigate = useNavigate();

  const imageUrl =
    place.images?.[0]?.url ||
    "https://placehold.co/600x400/0f172a/ffffff?text=Hiddenly";

  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-slate-900/60
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-cyan-400/30
        hover:shadow-[0_20px_60px_rgba(0,255,255,0.08)]
      "
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={imageUrl}
          alt={place.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* Like Button */}
        <button
          className="
            absolute
            right-4
            top-4
            rounded-full
            bg-black/40
            p-2.5
            backdrop-blur-md
            transition-all
            hover:scale-110
            hover:bg-cyan-500
          "
        >
          <FiHeart className="text-white" size={18} />
        </button>

        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <Badge>{place.category}</Badge>

          {place.isVerified && (
            <Badge variant="success">
              <span className="flex items-center gap-1">
                <FiCheckCircle size={12} />
                Verified
              </span>
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-5 p-5">
        {/* Title */}
        <div>
          <h3 className="line-clamp-1 text-2xl font-bold text-white">
            {place.name}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-slate-400">
            <FiMapPin size={15} />
            <span className="text-sm">
              {place.city}, {place.state}
            </span>
          </div>
        </div>

        {/* Creator */}
        <div className="flex items-center justify-between rounded-xl bg-white/5 p-3">
          <div className="flex items-center gap-3">
            <UserHoverCard
  username={place.createdBy?.username}
>
  {place.createdBy?.avatar ? (
    <img
      src={place.createdBy.avatar}
      alt={place.createdBy.fullName}
      className="h-10 w-10 cursor-pointer rounded-full object-cover"
    />
  ) : (
    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-cyan-500/20">
      <FiUser className="text-cyan-400" />
    </div>
  )}
</UserHoverCard>

            <div>
              <p className="text-xs text-slate-400">
                Shared by
              </p>

              <UserHoverCard
  username={place.createdBy?.username}
>
  <p className="cursor-pointer text-sm font-medium text-white transition hover:text-cyan-400">
    @{place.createdBy?.username || "hiddenly"}
  </p>
</UserHoverCard>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-sm leading-6 text-slate-300">
          {place.description}
        </p>

        {/* Experience Highlights */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm">
            <FiClock className="text-cyan-400" />
            <span>{place.bestTime}</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm">
  ⭐
  <span>
    {place.averageRating || 0} ({place.totalReviews || 0} Reviews)
  </span>
</div>

          {place.wifi && (
            <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm">
              <FiWifi className="text-cyan-400" />
              <span>Wi-Fi</span>
            </div>
          )}

          {place.parking && (
            <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm">
              <FiTruck className="text-cyan-400" />
              <span>Parking</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
  ⭐
  <span>{place.averageRating || 0}</span>
</div>

          <div className="flex items-center gap-2">
            <FiEye />
            <span>{place.views}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-white/10 pt-5">
          <div>
            <p className="text-xs text-slate-500">
              Budget
            </p>

            <p className="font-semibold text-cyan-400">
              {place.budget}
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => navigate(`/place/${place._id}`)}
          >
            View Place
          </Button>
        </div>
      </div>
    </article>
  );
};

export default PlaceCard;