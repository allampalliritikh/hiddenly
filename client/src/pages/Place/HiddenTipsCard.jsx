const HiddenTipsCard = ({ hiddenTips = [] }) => {
  return (
    <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-5 text-2xl font-semibold text-white">
        Hidden Tips
      </h2>

      {hiddenTips.length > 0 ? (
        <ul className="space-y-3">
          {hiddenTips.map((tip, index) => (
            <li
              key={index}
              className="rounded-xl bg-slate-900/60 p-4 text-slate-300"
            >
              💡 {tip}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-400">
          No hidden tips available.
        </p>
      )}
    </div>
  );
};

export default HiddenTipsCard;