const QuickInfoCard = ({ place }) => {
  const items = [
    {
      label: "Category",
      value: place.category,
      color: "text-white",
    },
    {
      label: "Budget",
      value: place.budget,
      color: "text-cyan-400",
    },
    {
      label: "Best Time",
      value: place.bestTime,
      color: "text-white",
    },
    {
      label: "Photography Score",
      value: `${place.photographyScore}/10`,
      color: "text-white",
    },
  ];

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
        >
          <p className="text-sm text-slate-400">
            {item.label}
          </p>

          <h3 className={`mt-2 text-lg font-semibold ${item.color}`}>
            {item.value}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default QuickInfoCard;