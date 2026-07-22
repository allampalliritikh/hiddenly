import {
  FiGrid,
  FiDollarSign,
  FiClock,
  FiCamera,
} from "react-icons/fi";

const QuickInfoCard = ({ place }) => {
  const items = [
    {
      label: "Category",
      value: place.category || "-",
      icon: <FiGrid size={22} className="text-cyan-400" />,
      color: "text-white",
    },
    {
      label: "Budget",
      value: place.budget || "-",
      icon: (
        <FiDollarSign
          size={22}
          className="text-green-400"
        />
      ),
      color: "text-green-400",
    },
    {
      label: "Best Time",
      value: place.bestTime || "-",
      icon: (
        <FiClock
          size={22}
          className="text-amber-400"
        />
      ),
      color: "text-white",
    },
    {
      label: "Photography Score",
      value: `${place.photographyScore ?? 5}/10`,
      icon: (
        <FiCamera
          size={22}
          className="text-pink-400"
        />
      ),
      color: "text-white",
    },
  ];

  return (
    <section className="mt-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="group rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              {item.icon}
            </div>

            <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
              {item.label}
            </p>

            <h3
              className={`mt-3 text-xl font-bold ${item.color}`}
            >
              {item.value}
            </h3>

            {item.label === "Photography Score" && (
              <div className="mt-5">
                <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-pink-500 via-cyan-500 to-green-400 transition-all duration-500"
                    style={{
                      width: `${
                        (place.photographyScore ?? 5) * 10
                      }%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickInfoCard;