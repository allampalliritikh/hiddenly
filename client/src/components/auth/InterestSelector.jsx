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
      <label className="mb-3 block text-slate-700">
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
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-400"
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