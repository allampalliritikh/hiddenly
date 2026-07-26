import {
  FiGrid,
  FiDollarSign,
  FiClock,
  FiCamera,
  FiUsers,
} from "react-icons/fi";

const CROWD_COLORS = {
  Low: "text-green-600",
  Medium: "text-amber-600",
  High: "text-rose-600",
};

const QuickInfoCard = ({ place }) => {
  const crowdLevel = place.crowdLevel || "Medium";

  const items = [
    {
      label: "Category",
      value: place.category || "-",
      icon: <FiGrid size={22} className="text-blue-600" />,
      color: "text-slate-900",
    },
    {
      label: "Budget",
      value: place.budget || "-",
      icon: (
        <FiDollarSign
          size={22}
          className="text-green-600"
        />
      ),
      color: "text-green-600",
    },
    {
      label: "Best Time",
      value: place.bestTime || "-",
      icon: (
        <FiClock
          size={22}
          className="text-amber-600"
        />
      ),
      color: "text-slate-900",
    },
    {
      label: "Crowd Level",
      value: crowdLevel,
      icon: (
        <FiUsers
          size={22}
          className={CROWD_COLORS[crowdLevel]}
        />
      ),
      color: CROWD_COLORS[crowdLevel],
    },
    {
      label: "Photography Score",
      value: `${place.photographyScore ?? 5}/10`,
      icon: (
        <FiCamera
          size={22}
          className="text-pink-600"
        />
      ),
      color: "text-slate-900",
    },
  ];

  return (
    <section className="mt-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50">
              {item.icon}
            </div>

            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              {item.label}
            </p>

            <h3
              className={`mt-3 text-xl font-bold ${item.color}`}
            >
              {item.value}
            </h3>

            {item.label === "Photography Score" && (
              <div className="mt-5">
                <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-pink-500 via-blue-500 to-green-500 transition-all duration-500"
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