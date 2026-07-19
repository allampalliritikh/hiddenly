const OPTIONS = [
  "Cafes",
  "Street Food",
  "Restaurants",
  "Nature",
  "Photography",
  "Nightlife",
  "Road Trips",
  "Shopping",
];

const InterestSelector = ({
  selected,
  onChange,
}) => {
  const toggleInterest = (interest) => {
    if (selected.includes(interest)) {
      onChange(
        selected.filter((i) => i !== interest)
      );
    } else {
      onChange([...selected, interest]);
    }
  };

  return (
    <div>
      <label className="mb-3 block text-slate-300">
        Interests
      </label>

      <div className="flex flex-wrap gap-3">
        {OPTIONS.map((interest) => (
          <button
            type="button"
            key={interest}
            onClick={() =>
              toggleInterest(interest)
            }
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selected.includes(interest)
                ? "bg-cyan-500 text-slate-950"
                : "border border-white/10 bg-slate-900/60 text-white hover:border-cyan-400"
            }`}
          >
            {interest}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InterestSelector;