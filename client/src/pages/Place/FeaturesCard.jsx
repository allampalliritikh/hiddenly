const FeaturesCard = ({ place }) => {
  const features = [
    {
      icon: "📶",
      label: "Wi-Fi",
      value: place.wifi ? "Available" : "Not Available",
    },
    {
      icon: "🚗",
      label: "Parking",
      value: place.parking ? "Available" : "Not Available",
    },
    {
      icon: "❤️",
      label: "Date Friendly",
      value: place.dateFriendly ? "Yes" : "No",
    },
    {
      icon: "👨‍👩‍👧",
      label: "Family Friendly",
      value: place.familyFriendly ? "Yes" : "No",
    },
    {
      icon: "♿",
      label: "Accessibility",
      value: place.accessibility ? "Yes" : "No",
    },
    {
      icon: "🐶",
      label: "Pet Friendly",
      value: place.petFriendly ? "Yes" : "No",
    },
  ];

  return (
    <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        Features
      </h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.label}
            className="rounded-xl bg-slate-900/60 p-4 text-white"
          >
            {feature.icon} {feature.label}: {feature.value}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesCard;