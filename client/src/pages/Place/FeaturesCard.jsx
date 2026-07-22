import {
  FiWifi,
  FiHeart,
  FiUsers,
  FiMapPin,
} from "react-icons/fi";
import { FaParking, FaPaw, FaWheelchair } from "react-icons/fa";

const FeaturesCard = ({ place }) => {
  const features = [
    {
      icon: <FiWifi size={22} className="text-cyan-400" />,
      label: "Wi-Fi",
      available: place.wifi,
    },
    {
      icon: <FaParking size={22} className="text-blue-400" />,
      label: "Parking",
      available: place.parking,
    },
    {
      icon: <FiHeart size={22} className="text-red-400" />,
      label: "Date Friendly",
      available: place.dateFriendly,
    },
    {
      icon: <FiUsers size={22} className="text-green-400" />,
      label: "Family Friendly",
      available: place.familyFriendly,
    },
    {
      icon: (
        <FaWheelchair
          size={22}
          className="text-yellow-400"
        />
      ),
      label: "Accessibility",
      available: place.accessibility,
    },
    {
      icon: <FaPaw size={22} className="text-pink-400" />,
      label: "Pet Friendly",
      available: place.petFriendly,
    },
  ];

  return (
    <section className="mt-10 rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10">
          <FiMapPin
            size={24}
            className="text-cyan-400"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Features
          </h2>

          <p className="text-sm text-slate-400">
            Amenities and highlights available at this place.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.label}
            className={`group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
              feature.available
                ? "border-cyan-500/20 bg-cyan-500/5 hover:border-cyan-400/40"
                : "border-white/10 bg-slate-800/50 hover:border-white/20"
            }`}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800">
              {feature.icon}
            </div>

            <h3 className="text-lg font-semibold text-white">
              {feature.label}
            </h3>

            <span
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                feature.available
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {feature.available
                ? "Available"
                : "Not Available"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesCard;